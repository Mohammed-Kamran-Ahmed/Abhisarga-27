import { z } from "zod";

export const timelineSchema = z.object({
  total: z.number().positive(),
  frames: z.object({
    count: z.number().int().positive(),
    fps: z.number().positive(),
    width: z.number().int().positive(),
    height: z.number().int().positive(),
    pattern: z.string().startsWith("/media/story/frames/"),
  }),
  clips: z.array(z.object({
    id: z.string(),
    scene: z.number().int(),
    start: z.number().nonnegative(),
    end: z.number().positive(),
    startFrame: z.number().int().positive(),
    endFrame: z.number().int().positive(),
  }).refine((clip) => clip.end > clip.start, "clip end must follow start")),
});

export type StoryTimeline = z.infer<typeof timelineSchema>;
export type StorySection = { scene: number; top: number; height: number };
export type StoryKeyframe = { scroll: number; time: number };

/** Converts the six section bounds and named clips into a monotonic scroll/time curve. */
export function buildKeyframes(
  sections: StorySection[],
  timeline: StoryTimeline,
  options: { introReveal?: { scroll: number; time: number }; viewportHeight?: number } = {},
): StoryKeyframe[] {
  const ordered = [...sections].sort((a, b) => a.scene - b.scene);
  const clip = (id: string) => timeline.clips.find((item) => item.id === id);
  if (ordered.length < 6) return [];
  const points: StoryKeyframe[] = [];
  const add = (scroll: number, time: number) => points.push({ scroll, time });
  const at = (scene: number) => ordered.find((item) => item.scene === scene)!;
  const addMain = (scene: number, id: string) => {
    const section = at(scene); const item = clip(id);
    if (!item) return;
    add(section.top, item.start);
    if (scene === 1 && options.introReveal && options.introReveal.scroll > section.top && options.introReveal.scroll < section.top + section.height * 0.7) {
      add(options.introReveal.scroll, Math.min(item.end, Math.max(item.start, options.introReveal.time)));
    }
    if (scene === 6 && options.viewportHeight) {
      // Finish the marquee 60vh before #story reaches the viewport bottom, then hold it.
      const finaleScroll = Math.max(section.top, section.top + section.height - options.viewportHeight * 1.6);
      if (finaleScroll < section.top + section.height * 0.7) add(finaleScroll, item.end);
    }
    add(section.top + section.height * 0.7, item.end);
  };
  addMain(1, "projector");
  const bridgeA = clip("bridgeA");
  if (bridgeA) { add(at(1).top + at(1).height * 0.7, bridgeA.start); add(at(2).top, bridgeA.end); }
  addMain(2, "filmstrip");
  const filmstrip = clip("filmstrip");
  if (filmstrip) add(at(3).top, filmstrip.end);
  const bridgeB = clip("bridgeB");
  if (bridgeB) { add(at(3).top + at(3).height * 0.7, bridgeB.start); add(at(4).top, bridgeB.end); }
  addMain(4, "reel");
  const reel = clip("reel");
  if (reel) add(at(5).top, reel.end);
  const bridgeC = clip("bridgeC");
  if (bridgeC) { add(at(5).top + at(5).height * 0.7, bridgeC.start); add(at(6).top, bridgeC.end); }
  addMain(6, "marquee");
  points.sort((a, b) => a.scroll - b.scroll);
  // At a shared boundary, retain the later point so time does not jump backward.
  return points.reduce<StoryKeyframe[]>((result, point) => {
    const previous = result.at(-1);
    if (previous?.scroll === point.scroll) result[result.length - 1] = point;
    else if (!previous || point.time >= previous.time) result.push(point);
    return result;
  }, []);
}

export function timeAt(scrollY: number, keyframes: StoryKeyframe[]): number {
  if (!keyframes.length) return 0;
  if (scrollY <= keyframes[0].scroll) return keyframes[0].time;
  const last = keyframes[keyframes.length - 1];
  if (scrollY >= last.scroll) return last.time;
  for (let i = 1; i < keyframes.length; i++) {
    const right = keyframes[i]; const left = keyframes[i - 1];
    if (scrollY <= right.scroll) {
      const span = right.scroll - left.scroll;
      return span <= 0 ? right.time : left.time + (right.time - left.time) * ((scrollY - left.scroll) / span);
    }
  }
  return last.time;
}

/** Maps scroll position to a one-based, clamped frame index; equal-time spans remain holds. */
export function frameAt(scrollY: number, keyframes: StoryKeyframe[], fps: number, frameCount: number): number {
  if (frameCount <= 0) return 1;
  const frame = Math.round(timeAt(scrollY, keyframes) * fps) + 1;
  return Math.max(1, Math.min(frameCount, frame));
}

