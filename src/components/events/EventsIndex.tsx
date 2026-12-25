import Link from "next/link";
import { EventExplorer } from "@/components/events/EventExplorer";
import { EventTimeline } from "@/components/events/EventTimeline";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { MarqueeHeading } from "@/components/ui/MarqueeHeading";
import { cx } from "@/lib/cx";
import { getEvents } from "@/lib/repo/events";
import type { Track } from "@/lib/schemas/event";

/*
  EventsIndex: shared body of /events, /events/tech and /events/non-tech.
  A server component; EventExplorer and DayTabs are the client islands.
  The three-day timeline appears on /events only.
*/

const copy: Record<"all" | Track, { title: string; intro: string }> = {
  all: {
    title: "Events",
    intro:
      "Everything on the bill across the three days of Abhisarga 2027, tech and non-tech.",
  },
  tech: {
    title: "Tech events",
    intro: "Coding contests, electronics challenges, quizzes and more.",
  },
  "non-tech": {
    title: "Non-Tech events",
    intro: "Dance, music, film and stage events for every taste.",
  },
};

const tabs = [
  { key: "all", label: "All events", href: "/events" },
  { key: "tech", label: "Tech", href: "/events/tech" },
  { key: "non-tech", label: "Non-Tech", href: "/events/non-tech" },
] as const;

export async function EventsIndex({ track }: { track?: Track }) {
  const current = track ?? "all";
  const events = await getEvents(track);

  return (
    <div className="container-page flex flex-col gap-10 py-16">
      <MarqueeHeading as="h1">{copy[current].title}</MarqueeHeading>

      <p className="measure mx-auto text-center text-body">
        {copy[current].intro}
      </p>

      <nav aria-label="Event tracks">
        <ul className="flex flex-wrap justify-center gap-3">
          {tabs.map((tab) => (
            <li key={tab.key}>
              <Link
                href={tab.href}
                aria-current={tab.key === current ? "page" : undefined}
                className={cx(
                  "inline-flex min-h-11 items-center rounded-sm border-2 border-maroon px-4 font-sans text-base font-semibold no-underline",
                  tab.key === current ? "bg-maroon text-cream" : "text-maroon",
                )}
              >
                {tab.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {events.length > 0 ? (
        <>
          <EventExplorer events={events} />
          {!track ? (
            <div className="mt-6">
              <EventTimeline events={events} />
            </div>
          ) : null}
        </>
      ) : (
        <EmptyState
          title="The lineup is coming soon"
          message="Events will be announced here shortly."
        >
          <Button href="/">Back to home</Button>
        </EmptyState>
      )}
    </div>
  );
}
