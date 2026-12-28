import type { ArchiveEdition, ArchivePhoto } from "@/lib/schemas/community";

/*
  src/data/archive-data.ts
  Editions are real (brochure facts). The photos are SAMPLE placeholders,
  hidden in production, so the gallery shows "Photos coming soon" there.

  To add real photos:
  1. Put WebP files in public/media/archive/2026/ (about 1600px wide).
  2. Replace the sample records with real ones: src, alt text, width, height,
     caption, order. Remove sample: true.
  3. Replace the edition cover with a real photo the same way.
*/

const placeholder = (n: number) => ({
  src: "/media/placeholder-photo.svg",
  alt: `Placeholder for photo ${n} from Abhisarga 2026`,
  width: 1200,
  height: 900,
});

export const editions: ArchiveEdition[] = [
  {
    year: 2026,
    title: "Abhisarga 2026",
    summary:
      "Three days of technology, culture and entertainment at IIIT Sri City, 26 to 28 March 2026, with participants from across India.",
    cover: {
      src: "/media/placeholder-photo.svg",
      alt: "Placeholder for a cover photo from Abhisarga 2026",
      width: 1200,
      height: 900,
    },
    stats: [
      { label: "Registrations", value: "3500+" },
      { label: "Footfalls", value: "3000+" },
      { label: "Institutes", value: "70+" },
      { label: "Prizes", value: "₹8+ lakh" },
    ],
  },
];

export const photos: ArchivePhoto[] = Array.from({ length: 8 }, (_, i) => ({
  sample: true,
  id: `sample-2026-${i + 1}`,
  year: 2026,
  image: placeholder(i + 1),
  caption: `Placeholder photo ${i + 1}`,
  order: i + 1,
}));
