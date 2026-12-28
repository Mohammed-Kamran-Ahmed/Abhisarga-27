"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Smooths native page scrolling only while a story page is mounted. */
export function useLenis() {
  useEffect(() => {
    if (!document.querySelector("#story")) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    const updateScrollTrigger = () => ScrollTrigger.update();
    const tick = (time: number) => lenis?.raf(time * 1000);
    const stop = () => {
      if (!lenis) return;
      lenis.off("scroll", updateScrollTrigger);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenis = null;
    };
    const syncMotionPreference = () => {
      if (motion.matches) { stop(); return; }
      if (lenis) return;
      lenis = new Lenis({ smoothWheel: true, smoothKeyboard: false });
      lenis.on("scroll", updateScrollTrigger);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    };
    syncMotionPreference();
    motion.addEventListener("change", syncMotionPreference);

    return () => {
      motion.removeEventListener("change", syncMotionPreference);
      stop();
    };
  }, []);
}
