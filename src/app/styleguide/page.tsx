import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { MarqueeHeading } from "@/components/ui/MarqueeHeading";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";
import { StampStat } from "@/components/ui/StampStat";
import { TicketCard } from "@/components/ui/TicketCard";

/*
  src/app/styleguide/page.tsx
  Owner: D2 (foundation).
  Development-only review route for tokens and the eight core components at 390px and 1440px.
*/

export default function StyleguidePage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <div className="flex flex-col gap-16 py-12">
      <section className="container-page flex flex-col gap-6">
        <MarqueeHeading as="h1" glow>
          Styleguide
        </MarqueeHeading>
        <p className="measure text-body">
          Development-only reference for Abhisarga 2027 tokens, surfaces, and
          core components. Review at 390px and 1440px.
        </p>
      </section>

      <section className="container-page flex flex-col gap-6">
        <MarqueeHeading>Buttons</MarqueeHeading>
        <div className="flex flex-wrap gap-4">
          <Button variant="primary">Primary Action</Button>
          <Button variant="secondary">Secondary Action</Button>
          <Button href="/sponsors/call" variant="primary">
            Internal Link
          </Button>
        </div>
      </section>

      <section className="container-page flex flex-col gap-6">
        <MarqueeHeading>Stamp Stats</MarqueeHeading>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StampStat value="3 Days" label="Techno-Cultural Fest" />
          <StampStat value="2 Tracks" label="Tech & Non-Tech" />
          <StampStat value="11–13 Mar" label="2027 Dates" />
          <StampStat value="IIIT Sri City" label="Venue" />
        </div>
      </section>

      <section className="container-page flex flex-col gap-6">
        <MarqueeHeading>Cards & Ticket Cards</MarqueeHeading>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <TicketCard
            title="Sample Tech Event"
            category="Tech"
            summary="A ticket card with day, time, and venue."
            href="/events/sample-tech"
            day={1}
            startTime="10:00 AM"
            venue="Main Auditorium"
          />
          <TicketCard
            title="Sample Non-Tech Event"
            category="Non-Tech"
            summary="A ticket card with TBA schedule."
            href="/events/sample-non-tech"
          />
          <Card as="article" className="flex flex-col gap-3">
            <h3>Plain Paper Card</h3>
            <p>Used for general content, tiers, FAQs, and info blocks.</p>
          </Card>
        </div>
      </section>

      <section className="surface-theatre">
        <div className="film-holes" aria-hidden="true" />
        <div className="container-page flex flex-col items-center gap-6 py-12 text-center">
          <h2>Theatre Surface</h2>
          <p className="measure">
            Cream text on dark theatre background with gold accent button.
          </p>
          <Button variant="gold">Gold Button</Button>
        </div>
        <div className="film-holes" aria-hidden="true" />
      </section>

      <section className="container-page">
        <PlaceholderPage
          title="Placeholder Component"
          message="Used for Coming Soon routes."
        />
      </section>
    </div>
  );
}
