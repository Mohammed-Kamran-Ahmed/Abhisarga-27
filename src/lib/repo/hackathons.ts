import { hackathons as localHackathons } from "@/data/hackathon-data";
import { Hackathon } from "@/lib/schemas/hackathon";
import { assertLocalSource, hideSamples } from "./shared";

/*
  src/lib/repo/hackathons.ts
  Pages call these functions only.
*/

function loadHackathons(): Hackathon[] {
  assertLocalSource();
  const parsed = Hackathon.array().parse(localHackathons);

  const seen = new Set<string>();
  for (const item of parsed) {
    if (seen.has(item.slug))
      throw new Error(`Duplicate hackathon slug: ${item.slug}`);
    seen.add(item.slug);
  }
  return hideSamples(parsed);
}

/** Newest edition first, then by name. */
export async function getHackathons(edition?: number): Promise<Hackathon[]> {
  const all = loadHackathons().sort(
    (a, b) => b.edition - a.edition || a.name.localeCompare(b.name),
  );
  return edition ? all.filter((item) => item.edition === edition) : all;
}

export async function getHackathonBySlug(
  slug: string,
): Promise<Hackathon | null> {
  return loadHackathons().find((item) => item.slug === slug) ?? null;
}
