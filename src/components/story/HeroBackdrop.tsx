"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";

/*
  HeroBackdrop: the hero's moving background, as one small client island.
  1. The projector light follows the cursor sideways (and a horizontal finger
     drag on touch screens; vertical scrolling still works because the hero
     has touch-action: pan-y). It eases toward the pointer and returns to the
     centre when the pointer leaves.
  2. An optional background video (from src/data/media-data.ts). It never
     downloads until needed, plays only while on screen, never plays for
     reduced-motion visitors, and has a visible Pause button.
  Place it as the first child of a `relative isolate overflow-hidden` section.
*/

type Props = { video?: { src: string; poster: string } };

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export function HeroBackdrop({ video }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  // Assume reduced motion until checked, so nothing moves by mistake
  const [reduced, setReduced] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  // The light follows the pointer
  useEffect(() => {
    if (reduced) return;
    const host = rootRef.current?.parentElement;
    const beam = beamRef.current;
    if (!host || !beam) return;

    let target = 50;
    let current = 50;
    let frame = 0;

    const tick = () => {
      current += (target - current) * 0.12;
      beam.style.setProperty("--bx", `${current.toFixed(2)}%`);
      frame =
        Math.abs(target - current) > 0.05 ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onMove = (event: PointerEvent) => {
      const box = host.getBoundingClientRect();
      target = clamp(((event.clientX - box.left) / box.width) * 100, 10, 90);
      kick();
    };
    const onLeave = () => {
      target = 50;
      kick();
    };

    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced]);

  // Video: only play while at least a quarter is on screen
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [video]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (visible && !reduced && !userPaused) {
      void el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [visible, reduced, userPaused, video]);

  return (
    <>
      <div
        ref={rootRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {video ? (
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="none"
            poster={video.poster}
            tabIndex={-1}
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          >
            <source src={video.src} type="video/mp4" />
          </video>
        ) : null}

        <div
          ref={beamRef}
          className="absolute inset-0 bg-gradient-to-b from-cream to-transparent opacity-20"
          style={
            {
              "--bx": "50%",
              clipPath:
                "polygon(calc(var(--bx) - 6%) 0, calc(var(--bx) + 6%) 0, calc(var(--bx) + 50%) 100%, calc(var(--bx) - 50%) 100%)",
            } as React.CSSProperties
          }
        />
      </div>

      {video && !reduced ? (
        <div className="absolute bottom-4 right-4 z-10">
          <Button
            variant="gold"
            onClick={() => setUserPaused((paused) => !paused)}
          >
            {userPaused ? "Play video" : "Pause video"}
          </Button>
        </div>
      ) : null}
    </>
  );
}
