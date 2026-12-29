import Link from "next/link";
import { cx } from "@/lib/cx";
import { formatRupees } from "@/lib/format";

/*
  TicketCard: an event ticket with a category strip, the event summary,
  and a stub with day, time, venue and prize pool. No poster image, so
  cards stay short. Takes plain props (not tied to the Event schema).
  Missing details show "to be announced" instead of empty gaps.
*/

type Props = {
  title: string;
  category: string;
  summary: string;
  href: string;
  day?: 1 | 2 | 3 | null;
  startTime?: string | null;
  venue?: string | null;
  prizePool?: number | null;
  className?: string;
};

export function TicketCard({
  title,
  category,
  summary,
  href,
  day,
  startTime,
  venue,
  prizePool,
  className,
}: Props) {
  return (
    <article
      className={cx(
        "relative flex flex-col overflow-hidden rounded-sm border border-brown/30",
        "bg-paper-light text-ink shadow-[0_2px_0_var(--color-brown)] hover-lift",
        "has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4",
        "has-[a:focus-visible]:outline-maroon",
        className,
      )}
    >
      <p className="bg-crimson px-5 py-2 font-ticket text-sm uppercase tracking-widest text-cream">
        {category}
      </p>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="text-2xl">
          {/* Stretched link: the whole card is clickable */}
          <Link
            href={href}
            className="after:absolute after:inset-0 hover:underline"
          >
            {title}
          </Link>
        </h3>
        <p className="text-base">{summary}</p>
      </div>

      <hr className="perforation mx-5" />

      <dl className="grid gap-1 p-5 font-ticket text-sm">
        <div>
          <dt className="sr-only">Prize pool</dt>
          <dd>
            {prizePool ? (
              <>
                <span className="font-heading text-xl text-maroon">
                  {formatRupees(prizePool)}
                </span>{" "}
                prize pool
              </>
            ) : (
              "Prizes to be announced"
            )}
          </dd>
        </div>
        <div>
          <dt className="sr-only">Day</dt>
          <dd>{day ? `Day ${day}` : "Day to be announced"}</dd>
        </div>
        <div>
          <dt className="sr-only">Time</dt>
          <dd>{startTime ?? "Time to be announced"}</dd>
        </div>
        <div>
          <dt className="sr-only">Venue</dt>
          <dd>{venue ?? "Venue to be announced"}</dd>
        </div>
      </dl>
    </article>
  );
}
