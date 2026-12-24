import { z } from "zod";
import { Img, Link, Slug, sampleFlag } from "./common";

/*
  src/lib/schemas/community.ts
  Owner: D1. Members, FAQs and the archive.
*/

export const Member = z.object({
  ...sampleFlag,
  id: Slug,
  name: z.string(),
  role: z.string(),
  department: z.string(),
  photo: Img.optional(),
  links: z.array(Link),
  order: z.number(),
});

export const FAQ = z.object({
  ...sampleFlag,
  id: Slug,
  question: z.string(),
  answer: z.string(),
  category: z.string(),
  featured: z.boolean(),
  order: z.number(),
});

export const ArchiveEdition = z.object({
  ...sampleFlag,
  year: z.number(),
  title: z.string(),
  summary: z.string(),
  cover: Img,
  stats: z.array(z.object({ label: z.string(), value: z.string() })),
});

export const ArchivePhoto = z.object({
  ...sampleFlag,
  id: z.string(),
  year: z.number(),
  image: Img,
  caption: z.string().optional(),
  order: z.number(),
});

export type Member = z.infer<typeof Member>;
export type FAQ = z.infer<typeof FAQ>;
export type ArchiveEdition = z.infer<typeof ArchiveEdition>;
export type ArchivePhoto = z.infer<typeof ArchivePhoto>;

/** Guest talk speakers, shown on the home page credits and the About page. */
export const Guest = z.object({
  ...sampleFlag,
  id: Slug,
  name: z.string(),
  title: z.string(),
  edition: z.number(),
  photo: Img.optional(),
  order: z.number(),
});

export type Guest = z.infer<typeof Guest>;
export type GuestInput = z.input<typeof Guest>;