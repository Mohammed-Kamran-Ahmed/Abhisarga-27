"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { TicketCard } from "@/components/ui/TicketCard";
import { cx } from "@/lib/cx";
import { formatTime } from "@/lib/format";
import type { Event } from "@/lib/schemas/event";

/*
  EventExplorer: the only client island on the events pages.
  Filters by day and category. Without JavaScript the full list still
  renders, only the filter buttons do nothing.
*/

type DayFilter = "all" | "1" | "2" | "3" | "tba";

function Chip({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cx(
        "min-h-11 rounded-sm border-2 border-maroon px-4 font-sans text-base font-semibold",
        pressed ? "bg-maroon text-cream" : "bg-transparent text-maroon",
      )}
    >
      {children}
    </button>
  );
}

export function EventExplorer({ events }: { events: Event[] }) {
  const [day, setDay] = useState<DayFilter>("all");
  const [category, setCategory] = useState("all");

  const days = useMemo(
    () =>
      [
        ...new Set(
          events.map((e) => e.day).filter((d): d is 1 | 2 | 3 => d !== null),
        ),
      ].sort(),
    [events],
  );
  const hasTba = events.some((e) => e.day === null);
  const categories = useMemo(
    () => [...new Set(events.map((e) => e.category))].sort(),
    [events],
  );

  const visible = events.filter((e) => {
    const dayOk =
      day === "all" || (day === "tba" ? e.day === null : String(e.day) === day);
    const categoryOk = category === "all" || e.category === category;
    return dayOk && categoryOk;
  });

  const clear = () => {
    setDay("all");
    setCategory("all");
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        {days.length + (hasTba ? 1 : 0) > 1 ? (
          <div
            role="group"
            aria-label="Filter by day"
            className="flex flex-wrap gap-3"
          >
            <Chip pressed={day === "all"} onClick={() => setDay("all")}>
              All days
            </Chip>
            {days.map((d) => (
              <Chip
                key={d}
                pressed={day === String(d)}
                onClick={() => setDay(String(d) as DayFilter)}
              >
                Day {d}
              </Chip>
            ))}
            {hasTba ? (
              <Chip pressed={day === "tba"} onClick={() => setDay("tba")}>
                Day to be announced
              </Chip>
            ) : null}
          </div>
        ) : null}

        {categories.length > 1 ? (
          <div
            role="group"
            aria-label="Filter by category"
            className="flex flex-wrap gap-3"
          >
            <Chip
              pressed={category === "all"}
              onClick={() => setCategory("all")}
            >
              All categories
            </Chip>
            {categories.map((c) => (
              <Chip
                key={c}
                pressed={category === c}
                onClick={() => setCategory(c)}
              >
                {c}
              </Chip>
            ))}
          </div>
        ) : null}
      </div>

      <p aria-live="polite" className="font-ticket text-sm text-brown">
        Showing {visible.length} of {events.length} events
      </p>

      {visible.length > 0 ? (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((event) => (
            <li key={event.slug}>
              <TicketCard
                title={event.title}
                category={event.category}
                summary={event.summary}
                href={`/events/${event.slug}`}
                day={event.day}
                startTime={event.startTime ? formatTime(event.startTime) : null}
                venue={event.venue}
                prizePool={event.prizePool}
                className="h-full"
              />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title="No shows match"
          message="Try a different day or category to see more of the lineup."
        >
          <Button variant="secondary" onClick={clear}>
            Clear filters
          </Button>
        </EmptyState>
      )}
    </div>
  );
}
