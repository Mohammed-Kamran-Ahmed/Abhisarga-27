import Image from "next/image";
import type { Img } from "@/lib/schemas/common";
import { cx } from "@/lib/cx";

/*
  FilmStrip: a row of photo frames between sprocket holes.
  Frames without an image show a labelled placeholder, so the layout works
  before the real photos arrive. Scrollable by keyboard (Tab, then arrows).
*/

export type Frame = { image?: Img; label: string };

type Props = { frames: Frame[]; label: string; className?: string };

export function FilmStrip({ frames, label, className }: Props) {
  return (
    <div className={cx("surface-theatre rounded-sm", className)}>
      <div className="film-holes" aria-hidden="true" />
      <div
        role="region"
        aria-label={label}
        tabIndex={0}
        className="overflow-x-auto px-4 py-4"
      >
        <ul className="flex w-max gap-4">
          {frames.map((frame) => (
            <li
              key={frame.label}
              className="relative aspect-[4/3] w-56 shrink-0 overflow-hidden rounded-sm border-2 border-cream/40 md:w-64"
            >
              {frame.image ? (
                <Image
                  src={frame.image.src}
                  alt={frame.image.alt}
                  fill
                  sizes="256px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-brown p-4 text-center font-ticket text-sm text-cream">
                  {frame.label}
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div className="film-holes" aria-hidden="true" />
    </div>
  );
}
