import { events as localEvents } from "@/data/event-data";
import { Event, type Track } from "@/lib/schemas/event";
import { assertLocalSource, hideSamples } from "./shared";

/*
  src/lib/repo/events.ts
  Pages call these functions only. They never import src/data/ directly.
*/

function loadEvents(): Event[] {
  assertLocalSource();
  const parsed = Event.array().parse(localEvents);

  const seen = new Set<string>();
  for (const event of parsed) {
    if (seen.has(event.slug))
      throw new Error(`Duplicate event slug: ${event.slug}`);
    seen.add(event.slug);
  }
  return hideSamples(parsed);
}

/** Day first (unscheduled last), then start time, then title. */
function byOrder(a: Event, b: Event): number {
  return (
    (a.day ?? 99) - (b.day ?? 99) ||
    (a.startTime ?? "99:99").localeCompare(b.startTime ?? "99:99") ||
    a.title.localeCompare(b.title)
  );
}

export async function getEvents(track?: Track): Promise<Event[]> {
  const all = loadEvents().sort(byOrder);
  return track ? all.filter((event) => event.track === track) : all;
}

export async function getEventBySlug(slug: string): Promise<Event | null> {
  return loadEvents().find((event) => event.slug === slug) ?? null;
}

/** For generateStaticParams on /events/[eventSlug]. */
export async function getEventSlugs(): Promise<string[]> {
  return loadEvents().map((event) => event.slug);
}
