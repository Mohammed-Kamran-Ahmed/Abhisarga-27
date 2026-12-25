import Link from "next/link";
import { DayTabs, type DayPanel } from "@/components/events/DayTabs";
import { MarqueeHeading } from "@/components/ui/MarqueeHeading";
import { cx } from "@/lib/cx";
import { festDate, formatTime } from "@/lib/format";
import type { Event } from "@/lib/schemas/event";

/*
  EventTimeline: Day 1 to 3, both tracks, on /events.
  Events with no day yet are listed below under "Day to be announced".
  Pass events already sorted by day and time (getEvents does this).
*/

const DAYS = [1, 2, 3] as const;

function TrackBadge({ track }: { track: Event["track"] }) {
  return (
    <span
      className={cx(
        "inline-block rounded-sm border px-2 py-0.5 font-ticket text-xs",
        track === "tech"
          ? "border-maroon text-maroon"
          : "border-brown text-brown",
      )}
    >
      {track === "tech" ? "Tech" : "Non-Tech"}
    </span>
  );
}

function TimelineList({ events }: { events: Event[] }) {
  if (events.length === 0) {
    return <p className="text-brown">Nothing scheduled yet.</p>;
  }

  return (
    <ol className="relative flex flex-col gap-6 border-l-2 border-maroon pl-6">
      {events.map((event) => (
        <li key={event.slug} className="relative flex flex-col gap-1">
          <span
            aria-hidden="true"
            className="absolute -left-[31px] top-2 size-3 rounded-full bg-maroon"
          />
          <p className="font-ticket text-sm text-brown">
            {event.startTime
              ? formatTime(event.startTime)
              : "Time to be announced"}
          </p>
          <h4 className="text-xl">
            <Link href={`/events/${event.slug}`}>{event.title}</Link>
          </h4>
          <p className="text-base">{event.venue ?? "Venue to be announced"}</p>
          <div>
            <TrackBadge track={event.track} />
          </div>
        </li>
      ))}
    </ol>
  );
}

export function EventTimeline({ events }: { events: Event[] }) {
  const panels: DayPanel[] = DAYS.map((day) => ({
    id: `day-${day}`,
    label: `Day ${day}`,
    content: (
      <>
        <h3 className="text-2xl">Day {day}</h3>
        <p className="mb-4 font-ticket text-sm text-brown">{festDate(day)}</p>
        <TimelineList events={events.filter((event) => event.day === day)} />
      </>
    ),
  }));

  const unscheduled = events.filter((event) => event.day === null);

  return (
    <section aria-labelledby="timeline-title" className="flex flex-col gap-8">
      <MarqueeHeading id="timeline-title">Three-day timeline</MarqueeHeading>

      <DayTabs panels={panels} idPrefix="timeline" />

      {unscheduled.length > 0 ? (
        <div>
          <h3 className="text-2xl">Day to be announced</h3>
          <p className="mb-4 font-ticket text-sm text-brown">
            These events have no schedule yet.
          </p>
          <TimelineList events={unscheduled} />
        </div>
      ) : null}
    </section>
  );
}
