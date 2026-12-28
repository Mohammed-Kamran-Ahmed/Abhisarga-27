import Image from "next/image";
import { cx } from "@/lib/cx";
import type { ArchivePhoto } from "@/lib/schemas/community";

/*
  BentoGallery: a fixed bento layout of seven photo tiles, no scrolling.
  Tiles without a photo show a "Photo coming soon" block, so the layout
  holds even before the real '26 photos exist. Two columns on phones,
  four from 768px up; grid-flow-dense fills any gaps.
*/

const tiles = [
  "col-span-2 row-span-2", // large feature
  "",
  "",
  "col-span-2",
  "",
  "col-span-2",
  "",
];

export function BentoGallery({ photos }: { photos: ArchivePhoto[] }) {
  return (
    <ul className="grid auto-rows-[9rem] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[11rem] md:grid-cols-4 md:gap-4">
      {tiles.map((span, i) => {
        const photo = photos[i];
        return (
          <li
            key={i}
            className={cx(
              "img-zoom relative overflow-hidden rounded-sm border-2 border-brown/40",
              span,
            )}
          >
            {photo ? (
              <Image
                src={photo.image.src}
                alt={photo.image.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-brown p-4 text-center font-ticket text-sm text-cream">
                Photo coming soon
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
