"use client";

import { useState } from "react";
import Image from "next/image";
import type { Sponsor } from "@/lib/schemas/sponsor";
import { cx } from "@/lib/cx";

/*
  LogoMarquee. Owner: D2.
  Two rows on desktop, one row on tablet/mobile, with an accessible pause control.
  Stops automatically under prefers-reduced-motion.
*/

type Props = {
  sponsors: Sponsor[];
  label?: string;
};

function MarqueeItem({ sponsor }: { sponsor: Sponsor }) {
  return (
    <div className="flex shrink-0 items-center gap-3 rounded-sm border border-maroon/20 bg-paper-light px-5 py-3">
      <Image
        src={sponsor.logo.src}
        alt={sponsor.logo.alt}
        width={40}
        height={40}
        className="h-10 w-10 object-contain"
      />
      <div className="flex flex-col">
        <span className="font-sans text-sm font-medium text-ink">
          {sponsor.name}
        </span>
        <span className="font-ticket text-xs text-brown">
          {sponsor.edition}
          {sponsor.sample ? " · Sample" : ""}
        </span>
      </div>
    </div>
  );
}

function MarqueeRow({
  sponsors,
  paused,
  reverse = false,
  className,
}: {
  sponsors: Sponsor[];
  paused: boolean;
  reverse?: boolean;
  className?: string;
}) {
  const repeated = [...sponsors, ...sponsors];
  return (
    <div className={cx("overflow-hidden py-1", className)}>
      <div
        data-paused={paused ? "true" : "false"}
        className={cx(
          "marquee-track gap-4",
          reverse && "marquee-track-reverse",
        )}
      >
        {repeated.map((sponsor, idx) => (
          <MarqueeItem key={`${sponsor.id}-${idx}`} sponsor={sponsor} />
        ))}
      </div>
    </div>
  );
}

export function LogoMarquee({
  sponsors,
  label = "Previous and featured sponsors",
}: Props) {
  const [paused, setPaused] = useState(false);

  if (sponsors.length === 0) return null;

  return (
    <div className="flex flex-col gap-4" aria-label={label}>
      <div className="flex items-center justify-between gap-4">
        <p className="font-ticket text-xs uppercase tracking-wider text-brown">
          {label}
        </p>
        <button
          type="button"
          aria-pressed={paused}
          onClick={() => setPaused((p) => !p)}
          className="inline-flex min-h-11 items-center justify-center rounded-sm border border-maroon px-4 py-1.5 font-sans text-sm font-medium text-maroon hover-lift"
        >
          {paused ? "Play scroll" : "Pause scroll"}
        </button>
      </div>

      <div className="rounded-sm border-y-2 border-maroon/25 bg-paper-light/60 py-3">
        <MarqueeRow sponsors={sponsors} paused={paused} />
        <MarqueeRow
          sponsors={sponsors}
          paused={paused}
          reverse
          className="hidden lg:block"
        />
      </div>
    </div>
  );
}
