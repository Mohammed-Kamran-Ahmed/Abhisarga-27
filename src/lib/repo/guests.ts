import { guests as localGuests } from "@/data/guest-data";
import { Guest } from "@/lib/schemas/community";
import { assertLocalSource, hideSamples } from "./shared";

/*
  src/lib/repo/guests.ts
  Pages call these functions only.
*/

function loadGuests(): Guest[] {
  assertLocalSource();
  const parsed = Guest.array().parse(localGuests);

  const seen = new Set<string>();
  for (const guest of parsed) {
    if (seen.has(guest.id)) throw new Error(`Duplicate guest id: ${guest.id}`);
    seen.add(guest.id);
  }
  return hideSamples(parsed);
}

export async function getGuests(edition?: number): Promise<Guest[]> {
  const all = loadGuests().sort((a, b) => a.order - b.order);
  return edition ? all.filter((guest) => guest.edition === edition) : all;
}
