import { z } from "zod";
import { Link, Slug, Status, sampleFlag } from "./common";

/*
  src/lib/schemas/hackathon.ts
  Owner: D1. prizePool is in rupees (e.g. 200000 for Rs 2,00,000).
*/

export const Hackathon = z.object({
  ...sampleFlag,
  slug: Slug,
  edition: z.number(),
  name: z.string(),
  description: z.string(),
  prizePool: z.number().nullable(),
  durationHours: z.number().nullable(),
  participants: z.string().optional(),
  status: Status,
  timeline: z.array(z.object({ label: z.string(), at: z.string().nullable() })),
  rules: z.array(z.string()),
  registrationUrl: Link.nullable(),
});

export type Hackathon = z.infer<typeof Hackathon>;
export type HackathonInput = z.input<typeof Hackathon>;
