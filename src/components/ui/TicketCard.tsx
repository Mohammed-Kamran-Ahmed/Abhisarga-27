import Image from "next/image";
import Link from "next/link";
import type { Img } from "@/lib/schemas/common";
import { cx } from "@/lib/cx";

/*
  TicketCard: an event poster with a ticket stub underneath.
  Takes plain props (not tied to the Event schema) so D1 maps data in.
  Missing details show "to be announced" instead of empty gaps.
*/

type Props = {
  title: string;
  category: string;
  summary: string;
  href: string;
  image?: Img;
  day?: 1 | 2 | 3 | null;
  startTime?: string | null;
  venue?: string | null;
  className?: string;
};

export function TicketCard({
  title,
  category,
  summary,
  href,
  image,
  day,
  startTime,
  venue,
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
      <div className="img-zoom relative aspect-[3/4] w-full">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div
            className="flex h-full items-center justify-center bg-crimson p-6 text-center font-heading text-h2 text-cream"
            aria-hidden="true"
          >
            {category}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="font-ticket text-sm text-brown">{category}</p>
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
        <div className="flex gap-2">
          <dt className="sr-only">Day</dt>
          <dd>{day ? `Day ${day}` : "Day to be announced"}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="sr-only">Time</dt>
          <dd>{startTime ?? "Time to be announced"}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="sr-only">Venue</dt>
          <dd>{venue ?? "Venue to be announced"}</dd>
        </div>
      </dl>
    </article>
  );
}
