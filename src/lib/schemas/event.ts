import { z } from "zod";
import { Img, Link, Slug, Status, sampleFlag } from "./common";

/*
  src/lib/schemas/event.ts
  Owner: D1. Source of truth for events; types are inferred.
  startTime is stored as 24-hour "HH:MM" (e.g. "14:30") so events sort
  correctly. Format it for display in the component.
*/

/** /events/tech and /events/non-tech are real routes, so no event may use them. */
export const RESERVED_EVENT_SLUGS = ["tech", "non-tech"] as const;

export const EventSlug = Slug.refine(
  (s) => !(RESERVED_EVENT_SLUGS as readonly string[]).includes(s),
  { message: "This slug is reserved for a track page" },
);

export const Track = z.enum(["tech", "non-tech"]);

export const Event = z.object({
  ...sampleFlag,
  slug: EventSlug,
  title: z.string(),
  track: Track,
  category: z.string(),
  summary: z.string(),
  description: z.string(),
  day: z.union([z.literal(1), z.literal(2), z.literal(3)]).nullable(),
  startTime: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/)
    .nullable(),
  venue: z.string().nullable(),
  /** Prize pool in rupees (e.g. 10000). null means not announced yet. */
  prizePool: z.number().nullable().default(null),
  rules: z.array(z.string()),
  poster: Img.optional(),
  status: Status,
  registrationUrl: Link.nullable(),
});

export type Track = z.infer<typeof Track>;
export type Event = z.infer<typeof Event>;
/** Shape of raw data files, before validation. */
export type EventInput = z.input<typeof Event>;
