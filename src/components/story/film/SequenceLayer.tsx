"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { frameAt, buildKeyframes, timelineSchema, type StorySection } from "./timeline";
import { MarqueeTitle } from "./MarqueeTitle";

type FrameImage = HTMLImageElement | ImageBitmap;
type SequenceLayerProps = { onFailure?: () => void };

function closeFrame(frame: FrameImage) {
  if ("close" in frame && typeof frame.close === "function") frame.close();
}

function frameUrl(pattern: string, frame: number) {
  return pattern.replace("{0000}", String(frame).padStart(4, "0"));
}

export default function SequenceLayer({ onFailure }: SequenceLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const [host] = useState<HTMLElement | null>(() => typeof document === "undefined" ? null : document.body);
  const [progress, setProgress] = useState(0);
  const [sceneOneReady, setSceneOneReady] = useState(false);
  const [active, setActive] = useState(false);
  const [idleUrl, setIdleUrl] = useState<string | null>(null);
  const [idleVisible, setIdleVisible] = useState(false);
  const [failed, setFailed] = useState(false);
  const [timeline, setTimelineState] = useState<ReturnType<typeof timelineSchema.parse> | null>(null);
  const failureRef = useRef(onFailure);
  const idleFailedRef = useRef(false);
  useEffect(() => { failureRef.current = onFailure; }, [onFailure]);

  useEffect(() => {
    let cancelled = false;
    const story = document.querySelector<HTMLElement>("#story");
    if (!story) return;
    (async () => {
      try {
        const [response, idleExists] = await Promise.all([
          fetch("/media/story/timeline.json"),
          fetch("/media/story/story-idle.mp4", { method: "HEAD" }).then((idle) => idle.ok).catch(() => false),
        ]);
        if (!response.ok) throw new Error(`timeline ${response.status}`);
        const timeline = timelineSchema.parse(await response.json());
        if (document.querySelectorAll("#story [data-scene]").length !== 6) throw new Error("expected six #story [data-scene] sections");
        if (!cancelled) {
          setTimelineState(timeline);
          if (idleExists) setIdleUrl("/media/story/story-idle.mp4");
        }
      } catch (error) {
        if (process.env.NODE_ENV === "development") console.error("[StorySequence] timeline failed", error);
        if (!cancelled) { setFailed(true); failureRef.current?.(); }
      }
    })();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const story = document.querySelector<HTMLElement>("#story");
    if (!canvas || !story || !timeline) return;
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) { failureRef.current?.(); return; }

    const measureSections = (): StorySection[] => Array.from(document.querySelectorAll<HTMLElement>("#story [data-scene]"))
      .map((section) => ({ scene: Number(section.dataset.scene), top: section.getBoundingClientRect().top + window.scrollY, height: section.getBoundingClientRect().height }))
      .sort((a, b) => a.scene - b.scene);
    let sections = measureSections();
    if (sections.length !== 6 || sections.some((section) => !Number.isFinite(section.top + section.height))) {
      failureRef.current?.(); return;
    }

    const lowMemory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory !== undefined &&
      (navigator as Navigator & { deviceMemory?: number }).deviceMemory! <= 4 && typeof createImageBitmap === "function";
    const cached = new Map<number, FrameImage>();
    const loadedOnce = new Set<number>();
    const firstSceneFinished = new Set<number>();
    const loading = new Set<number>();
    const queued = new Set<number>();
    const urgentQueue: number[] = [];
    const backgroundQueue: number[] = [];
    const firstSceneFrames = new Set<number>();
    timeline.clips.filter((clip) => clip.scene === 1).forEach((clip) => {
      for (let frame = clip.startFrame; frame <= clip.endFrame; frame++) firstSceneFrames.add(frame);
    });
    if (!firstSceneFrames.size) { failureRef.current?.(); return; }
    const firstSceneFrameList = [...firstSceneFrames].sort((a, b) => a - b);
    const frameOrder = [
      ...firstSceneFrameList,
      ...Array.from({ length: timeline.frames.count }, (_, index) => index + 1).filter((frame) => frame % 4 === 0 && !firstSceneFrames.has(frame)),
      ...Array.from({ length: timeline.frames.count }, (_, index) => index + 1).filter((frame) => !firstSceneFrames.has(frame) && frame % 4 !== 0),
    ];
    let activeRequests = 0;
    let cacheVersion = 0;
    let sceneOneFailures = 0;
    let raf = 0;
    let resizeObserver: ResizeObserver | null = null;
    let isOnScreen = false;
    let lastScene = 0;
    let loopStartedAt = 0;
    let loopStartFrame = 1;
    let loopFadeStart = 1;
    let position = firstSceneFrameList[0] ?? 1;
    let lastDrawnFrame = -1;
    let lastDrawnVersion = -1;
    let lastDrawnBlend = -1;
    let lastIdleVisible = false;
    let loaderResolved = false;
    let failedNotified = false;
    let finaleOn = false;
    let idleBoundary = sections[0].top + sections[0].height * 0.4;
    let keyframes = buildKeyframes(sections, timeline, {
      introReveal: idleUrl ? { scroll: idleBoundary, time: 1.6 } : undefined,
      viewportHeight: window.innerHeight,
    });

    const fail = (error: unknown) => {
      if (failedNotified) return;
      failedNotified = true;
      if (process.env.NODE_ENV === "development") console.error("[StorySequence] frame load failed", error);
      setFailed(true);
      failureRef.current?.();
    };
    const evictOutsideWindow = (center: number) => {
      if (!lowMemory) return;
      for (const [frameNumber, image] of cached) {
        if (Math.abs(frameNumber - center) > 60) {
          closeFrame(image);
          cached.delete(frameNumber);
          cacheVersion++;
        }
      }
    };
    const pump = () => {
      while (activeRequests < 6) {
        const next = urgentQueue.shift() ?? backgroundQueue.shift();
        if (next === undefined) return;
        queued.delete(next);
        if (cached.has(next) || loading.has(next)) continue;
        loading.add(next);
        activeRequests++;
        const load = async () => {
          try {
            const url = frameUrl(timeline.frames.pattern, next);
            const response = await fetch(url);
            if (!response.ok) throw new Error(`${url} returned ${response.status}`);
            const blob = await response.blob();
            let image: FrameImage;
            if (lowMemory) {
              image = await createImageBitmap(blob);
            } else {
              const element = new window.Image();
              element.decoding = "async";
              const objectUrl = URL.createObjectURL(blob);
              element.src = objectUrl;
              try { await element.decode(); }
              finally { URL.revokeObjectURL(objectUrl); }
              image = element;
            }
            cached.set(next, image);
            loadedOnce.add(next);
            cacheVersion++;
            if (firstSceneFrames.has(next)) {
              firstSceneFinished.add(next);
              const count = [...firstSceneFrames].filter((frame) => loadedOnce.has(frame)).length;
              setProgress(Math.round((count / firstSceneFrames.size) * 100));
              if (firstSceneFinished.size === firstSceneFrames.size && !loaderResolved) {
                if (sceneOneFailures) { fail(new Error("one or more scene 1 frames could not be decoded")); return; }
                loaderResolved = true;
                setSceneOneReady(true);
              }
            }
            evictOutsideWindow(Math.round(position));
          } catch (error) {
            if (firstSceneFrames.has(next)) {
              sceneOneFailures++;
              firstSceneFinished.add(next);
              if (firstSceneFinished.size === firstSceneFrames.size) fail(error);
            }
          } finally {
            loading.delete(next);
            activeRequests--;
            pump();
          }
        };
        void load();
      }
    };
    const enqueue = (frame: number, urgent = false) => {
      if (frame < 1 || frame > timeline.frames.count || cached.has(frame) || loading.has(frame) || queued.has(frame)) return;
      queued.add(frame);
      (urgent ? urgentQueue : backgroundQueue).push(frame);
      pump();
    };
    frameOrder.forEach((frame) => enqueue(frame));

    const queueMemoryWindow = (center: number) => {
      if (!lowMemory) return;
      evictOutsideWindow(center);
      const start = Math.max(1, center - 60);
      const end = Math.min(timeline.frames.count, center + 60);
      const frames: number[] = [];
      for (let frame = start; frame <= end; frame++) if (!cached.has(frame) && !loading.has(frame) && !queued.has(frame)) frames.push(frame);
      frames.forEach((frame) => enqueue(frame, true));
    };
    const nearestLoaded = (wanted: number) => {
      if (cached.has(wanted)) return { frame: wanted, image: cached.get(wanted)! };
      let nearest = 0;
      let distance = Infinity;
      for (const [frame] of cached) {
        const nextDistance = Math.abs(frame - wanted);
        if (nextDistance < distance) { distance = nextDistance; nearest = frame; }
      }
      return nearest ? { frame: nearest, image: cached.get(nearest)! } : null;
    };
    const fitCanvas = () => {
      const bounds = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(bounds.width * dpr));
      canvas.height = Math.max(1, Math.round(bounds.height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastDrawnFrame = -1;
    };
    const drawFrame = (image: FrameImage, alpha = 1) => {
      const bounds = canvas.getBoundingClientRect();
      const scale = Math.min(bounds.width / timeline.frames.width, bounds.height / timeline.frames.height);
      const width = timeline.frames.width * scale;
      const height = timeline.frames.height * scale;
      context.globalAlpha = alpha;
      context.drawImage(image, (bounds.width - width) / 2, (bounds.height - height) / 2, width, height);
      context.globalAlpha = 1;
    };
    const isVisible = () => {
      const rect = story.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < window.innerHeight;
    };
    const activeSceneAt = () => {
      const pivot = window.innerHeight * 0.55;
      let scene = 1;
      sections.forEach((section) => { if (section.top - window.scrollY <= pivot) scene = section.scene; });
      return scene;
    };
    const setFinale = (scene: number, targetFrame: number) => {
      const marquee = timeline.clips.find((clip) => clip.id === "marquee");
      const next = !document.hidden && scene === 6 && Boolean(marquee && targetFrame >= marquee.endFrame) && story.getBoundingClientRect().bottom > 0;
      if (next === finaleOn) return;
      finaleOn = next;
      if (next) document.documentElement.dataset.storyFinale = "on";
      else delete document.documentElement.dataset.storyFinale;
    };
    const syncFilmTravel = (storyBottom: number) => {
      const travel = Math.max(0, window.innerHeight - storyBottom);
      if (layerRef.current) layerRef.current.style.transform = `translate3d(0, -${travel}px, 0)`;
      const sponsor = document.querySelector<HTMLElement>("#story .story-finale-sponsor");
      if (sponsor) sponsor.style.transform = `translate(-50%, -${travel}px)`;
    };
    const tick = () => {
      raf = 0;
      if (!isOnScreen || document.hidden) return;
      const scene = activeSceneAt();
      if (scene !== lastScene) { lastScene = scene; loopStartedAt = performance.now(); }
      const scrollTarget = frameAt(window.scrollY, keyframes, timeline.frames.fps, timeline.frames.count);
      let target = scrollTarget;
      let blend = 0;
      if (scene === 3 || scene === 5) {
        const sourceId = scene === 3 ? "filmstrip" : "reel";
        const source = timeline.clips.find((clip) => clip.id === sourceId);
        if (source) {
          const loopLength = Math.max(2, Math.round(1.5 * timeline.frames.fps));
          const loopStart = Math.max(source.startFrame, source.endFrame - loopLength + 1);
          const loopEnd = source.endFrame;
          const loopFrames = Math.max(1, loopEnd - loopStart + 1);
          loopStartFrame = loopStart;
          loopFadeStart = Math.max(loopStart, loopEnd - 5);
          target = loopStart + Math.floor(((performance.now() - loopStartedAt) / 1000) * timeline.frames.fps) % loopFrames;
          if (target >= loopFadeStart) blend = Math.min(1, (target - loopFadeStart + 1) / 6);
        }
      }
      position += (target - position) * 0.2;
      if (Math.abs(target - position) < 0.5) position = target;
      const frame = Math.max(1, Math.min(timeline.frames.count, Math.round(position)));
      queueMemoryWindow(target);
      setFinale(scene, scrollTarget);
      const idle = Boolean(idleUrl && !idleFailedRef.current && window.scrollY < idleBoundary);
      if (idle !== lastIdleVisible) { lastIdleVisible = idle; setIdleVisible(idle); }
      const crossfadeFrame = scene === 3 || scene === 5 ? loopStartFrame + Math.max(0, target - loopFadeStart) : frame;
      const layerA = nearestLoaded(frame);
      const layerB = blend > 0 ? nearestLoaded(crossfadeFrame) : null;
      if (frame !== lastDrawnFrame || cacheVersion !== lastDrawnVersion || Math.round(blend * 6) !== lastDrawnBlend) {
        const bounds = canvas.getBoundingClientRect();
        const theatreColor = getComputedStyle(document.documentElement)
          .getPropertyValue("--color-theatre")
          .trim();
        context.fillStyle = theatreColor || getComputedStyle(canvas).backgroundColor || "black";
        context.fillRect(0, 0, bounds.width, bounds.height);
        if (layerA) drawFrame(layerA.image);
        if (layerB) drawFrame(layerB.image, blend);
        lastDrawnFrame = frame;
        lastDrawnVersion = cacheVersion;
        lastDrawnBlend = Math.round(blend * 6);
      }
      raf = requestAnimationFrame(tick);
    };
    const updateViewport = () => {
      const storyRect = story.getBoundingClientRect();
      syncFilmTravel(storyRect.bottom);
      const visible = storyRect.bottom > 0 && storyRect.top < window.innerHeight;
      if (visible !== isOnScreen) {
        isOnScreen = visible;
        setActive(visible);
      }
      if (isOnScreen && !document.hidden) {
        if (!raf) raf = requestAnimationFrame(tick);
      } else {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        if (finaleOn) {
          finaleOn = false;
          delete document.documentElement.dataset.storyFinale;
        }
      }
    };
    const onVisibility = () => updateViewport();
    const resize = () => {
      fitCanvas();
      const measured = measureSections();
      if (measured.length === 6) {
        sections = measured;
        idleBoundary = sections[0].top + sections[0].height * 0.4;
        keyframes = buildKeyframes(sections, timeline, {
          introReveal: idleUrl ? { scroll: idleBoundary, time: 1.6 } : undefined,
          viewportHeight: window.innerHeight,
        });
      }
      updateViewport();
    };
    fitCanvas();
    isOnScreen = isVisible();
    syncFilmTravel(story.getBoundingClientRect().bottom);
    requestAnimationFrame(() => setActive(isOnScreen));
    if (isOnScreen) raf = requestAnimationFrame(tick);
    window.addEventListener("scroll", updateViewport, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", updateViewport);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      delete document.documentElement.dataset.storyFinale;
      document.querySelector<HTMLElement>("#story .story-finale-sponsor")?.style.removeProperty("transform");
      cached.forEach(closeFrame);
    };
  }, [idleUrl, timeline]);

  if (!host || failed) return null;
  return createPortal(
    <div ref={layerRef} className="story-film-layer" style={{ visibility: active ? "visible" : "hidden" }} aria-hidden="true">
      <canvas ref={canvasRef} className="story-film-canvas" />
      {idleUrl && <video className={`story-idle-video${idleVisible ? " is-visible" : ""}`} src={idleUrl} muted playsInline loop autoPlay onError={() => { idleFailedRef.current = true; setIdleVisible(false); }} />}
      <div className="story-scrim" />
      <MarqueeTitle />
      {!sceneOneReady && <div className="story-loader">
        <picture className="story-phoenix-frame bg-paper-light rounded-md p-2">
          <source media="(prefers-reduced-motion: reduce)" srcSet="/media/phoenix-still.webp" />
          <Image className="story-phoenix" src="/media/phoenix.webp" alt="" width={160} height={160} unoptimized />
        </picture>
        <div className="ab-beam" style={{ "--p": `${progress}%` } as React.CSSProperties} />
        <p className="font-ticket" aria-live="polite">Projector warming up · {progress}%</p>
      </div>}
    </div>,
    host,
  );
}
