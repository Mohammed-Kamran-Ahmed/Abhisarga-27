import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { MarqueeHeading } from "@/components/ui/MarqueeHeading";
import { formatDay, formatRupees, formatTime } from "@/lib/format";
import { getEventBySlug, getEventSlugs } from "@/lib/repo/events";

/*
  /events/[eventSlug]: one link and preview per event.
  States: unknown slug (404), tba, closed, registration open, and
  "box office opens soon" when there is no registration link yet.
*/

type Props = { params: Promise<{ eventSlug: string }> };

export async function generateStaticParams() {
  const slugs = await getEventSlugs();
  return slugs.map((eventSlug) => ({ eventSlug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { eventSlug } = await params;
  const event = await getEventBySlug(eventSlug);
  if (!event) return { title: "Event not found" };

  return {
    title: event.title,
    description: event.summary,
    alternates: { canonical: `/events/${event.slug}` },
  };
}

export default async function EventPage({ params }: Props) {
  const { eventSlug } = await params;
  const event = await getEventBySlug(eventSlug);
  if (!event) notFound();

  const isTba = event.status === "tba";
  const isClosed = event.status === "closed";
  const canRegister = !isClosed && event.registrationUrl !== null;

  const details = [
    { label: "Track", value: event.track === "tech" ? "Tech" : "Non-Tech" },
    { label: "Category", value: event.category },
    { label: "Day", value: formatDay(event.day) },
    {
      label: "Time",
      value: event.startTime
        ? formatTime(event.startTime)
        : "Time to be announced",
    },
    { label: "Venue", value: event.venue ?? "Venue to be announced" },
    {
      label: "Prize pool",
      value: event.prizePool
        ? formatRupees(event.prizePool)
        : "Prizes to be announced",
    },
  ];

  return (
    <div className="container-page flex flex-col gap-10 py-16">
      <p>
        <Link href="/events">← All events</Link>
      </p>

      <MarqueeHeading as="h1">{event.title}</MarqueeHeading>

      <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
        <div className="flex flex-col gap-8">
          {event.poster ? (
            <Image
              src={event.poster.src}
              alt={event.poster.alt}
              width={event.poster.width}
              height={event.poster.height}
              sizes="(min-width: 1024px) 66vw, 100vw"
              className="h-auto w-full rounded-sm"
              priority
            />
          ) : null}

          {isTba ? (
            <Card>
              <p>
                Details for this event are still to be announced. Check back
                soon.
              </p>
            </Card>
          ) : null}

          <section
            aria-labelledby="about-event"
            className="flex flex-col gap-3"
          >
            <h2 id="about-event" className="text-h2">
              About this event
            </h2>
            <p className="measure">{event.description}</p>
          </section>

          {event.rules.length > 0 ? (
            <section
              aria-labelledby="event-rules"
              className="flex flex-col gap-3"
            >
              <h2 id="event-rules" className="text-h2">
                Rules
              </h2>
              <ol className="measure list-decimal space-y-2 pl-6">
                {event.rules.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ol>
            </section>
          ) : null}
        </div>

        <aside
          aria-label="Event details"
          className="flex h-fit flex-col gap-6 rounded-sm border border-brown/30 bg-paper-light p-6 shadow-[0_2px_0_var(--color-brown)]"
        >
          <p className="font-ticket text-sm tracking-widest text-brown">
            ADMIT ONE
          </p>

          <dl className="flex flex-col gap-4">
            {details.map((item) => (
              <div key={item.label}>
                <dt className="font-ticket text-sm text-brown">{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>

          <hr className="perforation" />

          {isClosed ? (
            <div className="flex flex-col gap-3">
              <h2 className="text-2xl">Registration closed</h2>
              <p>Registration for this event has closed.</p>
              <Button href="/events" variant="secondary">
                All events
              </Button>
            </div>
          ) : canRegister ? (
            <Button href={event.registrationUrl!}>
              Register for this event
            </Button>
          ) : (
            <div className="flex flex-col gap-3">
              <h2 className="text-2xl">Box office opens soon</h2>
              <p>Registration for this event is not open yet.</p>
              <Button href="/events" variant="secondary">
                All events
              </Button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
