import { z } from "zod";
import { Img, Link, Slug, sampleFlag } from "./common";

/*
  src/lib/schemas/merchandise.ts
  Owner: D2. Merchandise contract from section 10.
*/

export const MerchandiseSchema = z.object({
  id: Slug,
  name: z.string(),
  description: z.string(),
  priceInr: z.number().nullable(),
  images: z.array(Img),
  sizes: z.array(z.string()),
  availability: z.enum(["available", "sold-out", "coming-soon"]),
  orderUrl: Link.nullable(),
  ...sampleFlag,
});

export type Merchandise = z.infer<typeof MerchandiseSchema>;
