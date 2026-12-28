"use client";

import Image from "next/image";
import { useState } from "react";
import { createPortal } from "react-dom";
import { MarqueeTitle } from "./MarqueeTitle";

export default function PosterLayer() {
  const [sections] = useState<HTMLElement[]>(() => typeof document === "undefined" ? [] : Array.from(document.querySelectorAll<HTMLElement>("#story [data-scene]")));
  return <>
    {sections.map((section, index) => createPortal(
      <div className="story-poster" aria-hidden="true"><Image src={`/media/story/poster-${index + 1}.webp`} alt="" fill sizes="100vw" priority={index === 0} className="object-contain" /><div className="story-scrim" /></div>,
      section,
      `poster-${index + 1}`,
    ))}
    {sections[5] ? createPortal(<MarqueeTitle staticMode />, sections[5], "marquee-title") : null}
  </>;
}
