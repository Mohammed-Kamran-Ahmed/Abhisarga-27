import { sponsorTiersData, sponsorsData } from "@/data/sponsors";
import {
  SponsorSchema,
  SponsorTierSchema,
  type Sponsor,
  type SponsorTier,
} from "@/lib/schemas/sponsor";

/*
  src/lib/repo/sponsors.ts
  Owner: D2. Reads local data (or Firestore in January via DATA_SOURCE),
  validates against Zod schemas, and hides sample records in production.
*/

const isProduction = process.env.VERCEL_ENV === "production";

function filterVisible<T extends { sample?: boolean }>(items: T[]): T[] {
  return isProduction ? items.filter((item) => !item.sample) : items;
}

export async function getSponsorTiers(): Promise<SponsorTier[]> {
  const source = process.env.DATA_SOURCE ?? "local";
  if (source === "firestore") {
    // Firestore Admin SDK integration arrives in January.
    // Returning validated local tiers until Firestore is wired.
  }

  const parsed = sponsorTiersData.map((tier) => SponsorTierSchema.parse(tier));
  return filterVisible(parsed).sort((a, b) => a.rank - b.rank);
}

export async function getSponsors(): Promise<Sponsor[]> {
  const source = process.env.DATA_SOURCE ?? "local";
  if (source === "firestore") {
    // Firestore Admin SDK integration arrives in January.
  }

  const parsed = sponsorsData.map((sponsor) => SponsorSchema.parse(sponsor));
  return filterVisible(parsed).sort((a, b) => b.edition - a.edition);
}

export async function getCurrentSponsors(edition = 2027): Promise<Sponsor[]> {
  const all = await getSponsors();
  return all.filter((s) => s.edition === edition);
}

export async function getPreviousSponsors(edition = 2027): Promise<Sponsor[]> {
  const all = await getSponsors();
  return all.filter((s) => s.edition < edition);
}
