import { z } from "zod";

/*
  src/lib/schemas/common.ts
  Owner: D2. Shared building blocks used by every domain schema.
  Taken verbatim from section 10 of the implementation plan, plus the
  inferred types and the sample flag. Do not change shapes without telling D1.
*/

/** URL-safe identifier: lowercase letters, digits, single hyphens. */
export const Slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);

/** An image with the size needed for next/image and a fixed ratio. */
export const Img = z.object({
  src: z.string(),
  alt: z.string(),
  width: z.number(),
  height: z.number(),
});

/** Where an event, hackathon or similar item stands. */
export const Status = z.enum(["upcoming", "open", "closed", "tba"]);

/** External links only: http or https. */
export const Link = z.url({ protocol: /^https?$/ });

/**
 * Sample records carry `sample: true` and are hidden in production,
 * so missing content shows "Coming soon" instead of fake data.
 * Spread this into any domain schema: z.object({ ...sampleFlag, ... })
 */
export const sampleFlag = { sample: z.boolean().optional() };

export type Slug = z.infer<typeof Slug>;
export type Img = z.infer<typeof Img>;
export type Status = z.infer<typeof Status>;
export type Link = z.infer<typeof Link>;
