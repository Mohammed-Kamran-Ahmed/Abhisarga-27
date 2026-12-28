import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { buildKeyframes, frameAt, timeAt, timelineSchema, type StoryTimeline } from "./timeline";

const timeline: StoryTimeline = { total: 36, frames: { count: 540, fps: 15, width: 960, height: 540, pattern: "/media/story/frames/f{0000}.webp" }, clips: [
  { id: "projector", scene: 1, start: 0, end: 5, startFrame: 1, endFrame: 76 }, { id: "bridgeA", scene: 1, start: 5, end: 8, startFrame: 76, endFrame: 121 },
  { id: "filmstrip", scene: 2, start: 8, end: 14, startFrame: 121, endFrame: 211 }, { id: "bridgeB", scene: 2, start: 14, end: 18, startFrame: 211, endFrame: 271 },
  { id: "reel", scene: 4, start: 18, end: 25, startFrame: 271, endFrame: 376 }, { id: "bridgeC", scene: 4, start: 25, end: 29, startFrame: 376, endFrame: 436 },
  { id: "marquee", scene: 6, start: 29, end: 36, startFrame: 436, endFrame: 540 },
] };
const sections = [1, 2, 3, 4, 5, 6].map((scene) => ({ scene, top: (scene - 1) * 1000, height: 1000 }));

describe("story timeline", () => {
  it("accepts the built public timeline with the Zod schema", () => {
    const json = JSON.parse(readFileSync("public/media/story/timeline.json", "utf8"));
    expect(() => timelineSchema.parse(json)).not.toThrow();
  });
  it("clamps before and after the keyframe range", () => {
    const frames = buildKeyframes(sections, timeline);
    expect(timeAt(-20, frames)).toBe(0);
    expect(timeAt(99999, frames)).toBe(36);
  });
  it("holds the filmstrip and reel end frames during scenes 3 and 5", () => {
    const frames = buildKeyframes(sections, timeline);
    expect(timeAt(2100, frames)).toBe(14);
    expect(timeAt(2600, frames)).toBe(14);
    expect(timeAt(4100, frames)).toBe(25);
    expect(timeAt(4600, frames)).toBe(25);
  });
  it("interpolates linearly and keeps time monotonic", () => {
    const frames = buildKeyframes(sections, timeline);
    expect(timeAt(350, frames)).toBeCloseTo(2.5);
    const values = Array.from({ length: 61 }, (_, i) => timeAt(i * 100, frames));
    expect(values.every((value, i) => i === 0 || value >= values[i - 1])).toBe(true);
  });
  it("maps scroll to clamped, monotonic frames and preserves held scene frames", () => {
    const frames = buildKeyframes(sections, timeline);
    expect(frameAt(-20, frames, timeline.frames.fps, timeline.frames.count)).toBe(1);
    expect(frameAt(99999, frames, timeline.frames.fps, timeline.frames.count)).toBe(timeline.frames.count);
    expect(frameAt(2100, frames, timeline.frames.fps, timeline.frames.count)).toBe(frameAt(2600, frames, timeline.frames.fps, timeline.frames.count));
    const values = Array.from({ length: 61 }, (_, index) => frameAt(index * 100, frames, timeline.frames.fps, timeline.frames.count));
    expect(values.every((value, index) => index === 0 || value >= values[index - 1])).toBe(true);
  });
  for (const viewportHeight of [900, 1080]) {
    it(`keeps the scroll-to-frame curve monotonic at ${viewportHeight}px viewport height`, () => {
      const viewportSections = Array.from({ length: 6 }, (_, index) => ({
        scene: index + 1,
        top: index * viewportHeight * 1.3,
        height: viewportHeight * 1.3,
      }));
      const frames = buildKeyframes(viewportSections, timeline);
      const samples = Array.from({ length: 101 }, (_, index) => frameAt(
        index * viewportHeight * 0.08,
        frames,
        timeline.frames.fps,
        timeline.frames.count,
      ));
      expect(samples[0]).toBe(1);
      expect(samples.every((frame, index) => index === 0 || frame >= samples[index - 1])).toBe(true);
    });
    it(`lights and holds the marquee 60vh before the story reaches the viewport edge (${viewportHeight}px)`, () => {
      const viewportSections = Array.from({ length: 6 }, (_, index) => ({
        scene: index + 1,
        top: index * viewportHeight * 1.3,
        height: viewportHeight * 1.3,
      }));
      viewportSections[5].height = viewportHeight * 1.9;
      const frames = buildKeyframes(viewportSections, timeline, { viewportHeight });
      const finaleScroll = viewportSections[5].top + viewportSections[5].height - viewportHeight * 1.6;
      const filmExitScroll = viewportSections[5].top + viewportSections[5].height - viewportHeight;
      expect(finaleScroll - viewportSections[5].top).toBeCloseTo(viewportHeight * 0.3);
      expect(filmExitScroll - finaleScroll).toBeCloseTo(viewportHeight * 0.6);
      expect(frameAt(finaleScroll - 100, frames, timeline.frames.fps, timeline.frames.count)).toBeLessThan(timeline.frames.count);
      expect(frameAt(finaleScroll, frames, timeline.frames.fps, timeline.frames.count)).toBe(timeline.frames.count);
      expect(frameAt(filmExitScroll, frames, timeline.frames.fps, timeline.frames.count)).toBe(timeline.frames.count);
    });
  }
});
