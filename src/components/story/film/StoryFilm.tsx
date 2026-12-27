"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useStoryEligibility } from "./useStoryEligibility";
import { nextStoryNavbarHidden } from "./navbarVisibility";
import { useLenis } from "./useLenis";

const SequenceLayer = dynamic(() => import("./SequenceLayer"), { ssr: false });
const PosterLayer = dynamic(() => import("./PosterLayer"), { ssr: false });

export default function StoryFilm() {
  const [ready, setReady] = useState(false);
  const [sequenceFailed, setSequenceFailed] = useState(false);
  const eligibility = useStoryEligibility();
  useLenis();
  useEffect(() => {
    let cancel = () => {};
    const idleWindow = window as Window & { requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    if (typeof idleWindow.requestIdleCallback === "function") {
      const id = idleWindow.requestIdleCallback(() => setReady(true), { timeout: 1200 });
      cancel = () => idleWindow.cancelIdleCallback?.(id);
    } else {
      const id = window.setTimeout(() => setReady(true), 200);
      cancel = () => window.clearTimeout(id);
    }
    return cancel;
  }, []);
  useEffect(() => {
    const afterStory = document.getElementById("after-story");
    if (!afterStory) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let revealed = false;
    let observer: IntersectionObserver | null = null;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      afterStory.classList.add("is-visible");
      observer?.disconnect();
    };
    const onMotionChange = () => { if (motion.matches) reveal(); };
    if (motion.matches || typeof IntersectionObserver === "undefined") reveal();
    else {
      afterStory.classList.add("reveal-ready");
      observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) reveal(); }, { threshold: 0.12 });
      observer.observe(afterStory);
      motion.addEventListener("change", onMotionChange);
    }
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", onMotionChange);
    };
  }, []);
  // Keep the navbar hidden through the whole story, then restore it at the story boundary.
  useEffect(() => {
    const story = document.getElementById("story");
    if (!story) return;
    const root = document.documentElement;
    const header = document.querySelector<HTMLElement>(".site-header");
    let frame = 0;
    let isHidden = false;
    const setHidden = (hidden: boolean) => {
      if (hidden === isHidden) return;
      isHidden = hidden;
      if (hidden) root.dataset.story = "playing";
      else delete root.dataset.story;
    };
    const update = () => {
      frame = 0;
      const rect = story.getBoundingClientRect();
      const measuredHeaderHeight = header?.getBoundingClientRect().height ?? 0;
      const headerHeight = measuredHeaderHeight > 0 ? measuredHeaderHeight : 72;
      const storyDocumentTop = rect.top + window.scrollY;
      const atMaxScroll = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setHidden(nextStoryNavbarHidden({
        hidden: isHidden,
        storyTop: rect.top,
        storyBottom: rect.bottom,
        storyDocumentTop,
        headerHeight,
        viewportHeight: window.innerHeight,
        atMaxScroll,
      }));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      delete root.dataset.story;
    };
  }, []);
  return <>
    {ready && (eligibility === "film" && !sequenceFailed ? <SequenceLayer onFailure={() => setSequenceFailed(true)} /> : <PosterLayer />)}
    <a className="ab-btn ab-btn--ghost ab-btn--sm story-skip" href="#after-story">Skip the story</a>
  </>;
}
