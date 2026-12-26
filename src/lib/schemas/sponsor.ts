import { z } from "zod";
import { Img, Link, Slug, sampleFlag } from "./common";

/*
  src/lib/schemas/sponsor.ts
  Owner: D2. SponsorTier and Sponsor contracts from section 10.
*/

export const SponsorTierSchema = z.object({
  id: Slug,
  name: z.string(),
  rank: z.number(),
  amountInr: z.number(),
  benefits: z.array(z.string()),
  ...sampleFlag,
});

export const SponsorSchema = z.object({
  id: Slug,
  name: z.string(),
  edition: z.number(),
  tierId: Slug.nullable(),
  category: z.string().optional(),
  logo: Img,
  url: Link.optional(),
  ...sampleFlag,
});

export type SponsorTier = z.infer<typeof SponsorTierSchema>;
export type Sponsor = z.infer<typeof SponsorSchema>;
