"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/*
  StoryCanvasLoader. Owner: D2.
  Gates Three.js loading:
    - Never loads under 768px, with prefers-reduced-motion, or without WebGL.
    - Loads via dynamic(..., { ssr: false }) after initial paint.
    - GSAP ScrollTrigger writes 0..1 progress into a ref (no React state per frame).
*/

const StoryCanvas = dynamic(() => import("./StoryCanvas"), { ssr: false });

function canRunWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") || canvas.getContext("webgl"),
    );
  } catch {
    return false;
  }
}

export function StoryCanvasLoader() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [activeScene, setActiveScene] = useState(1);
  const progressRef = useRef(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isDesktopOrTablet = window.matchMedia("(min-width: 768px)").matches;

    if (reducedMotion || !isDesktopOrTablet || !canRunWebGL()) {
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      setEnabled(true);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    gsap.registerPlugin(ScrollTrigger);

    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        progressRef.current = self.progress;
        const scene = Math.min(6, Math.max(1, Math.floor(self.progress * 6) + 1));
        setActiveScene((prev) => (prev === scene ? prev : scene));
      },
    });

    const onVisibilityChange = () => {
      setVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      trigger.kill();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <StoryCanvas
      progressRef={progressRef}
      activeScene={activeScene}
      visible={visible}
    />
  );
}
