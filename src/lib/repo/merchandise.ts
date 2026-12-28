import { merchandiseData } from "@/data/merchandise";
import {
  MerchandiseSchema,
  type Merchandise,
} from "@/lib/schemas/merchandise";

/*
  src/lib/repo/merchandise.ts
  Owner: D2. Reads local data (or Firestore in January via DATA_SOURCE),
  validates against Zod schemas, and hides sample records in production.
*/

const isProduction = process.env.VERCEL_ENV === "production";

export async function getMerchandise(): Promise<Merchandise[]> {
  const source = process.env.DATA_SOURCE ?? "local";
  if (source === "firestore") {
    // Firestore Admin SDK integration arrives in January.
  }

  const parsed = merchandiseData.map((item) => MerchandiseSchema.parse(item));
  return isProduction ? parsed.filter((item) => !item.sample) : parsed;
}
