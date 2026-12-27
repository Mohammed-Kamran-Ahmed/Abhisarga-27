"use client";

import { useEffect, useState } from "react";

export type StoryEligibility = "film" | "posters";

function readEligibility() {
  const width = window.innerWidth;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const saveData = connection?.saveData ?? false;
  const effectiveType = connection?.effectiveType ?? "unknown";
  const video = document.createElement("video");
  const canPlay = video.canPlayType("video/mp4");
  const checks = {
    width,
    prefersReducedMotion: reducedMotion,
    saveData,
    effectiveType,
    canPlayTypeMp4: canPlay,
  };
  const reasons = [
    ...(width < 768 ? ["width < 768px"] : []),
    ...(reducedMotion ? ["prefers-reduced-motion"] : []),
    ...(saveData ? ["connection.saveData"] : []),
    ...(["2g", "slow-2g"].includes(effectiveType) ? [`connection.effectiveType=${effectiveType}`] : []),
    ...(!canPlay ? ["video.canPlayType(video/mp4) returned an empty string"] : []),
  ];
  const eligibility: StoryEligibility = reasons.length ? "posters" : "film";
  if (process.env.NODE_ENV === "development") {
    console.info("[StoryFilm] eligibility checks", { ...checks, eligibility, reasons });
  }
  return eligibility;
}

export function useStoryEligibility(): StoryEligibility {
  const [eligibility, setEligibility] = useState<StoryEligibility>("posters");
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEligibility(readEligibility());
    update();
    window.addEventListener("resize", update, { passive: true });
    media.addEventListener("change", update);
    return () => { window.removeEventListener("resize", update); media.removeEventListener("change", update); };
  }, []);
  return eligibility;
}
