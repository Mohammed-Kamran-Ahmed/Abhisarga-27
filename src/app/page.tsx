import Link from "next/link";
import { StoryCanvasLoader } from "@/components/story/three/StoryCanvasLoader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { MarqueeHeading } from "@/components/ui/MarqueeHeading";
import { StampStat } from "@/components/ui/StampStat";
import { TicketCard } from "@/components/ui/TicketCard";

/*
  Home page with D2's gated 3D story layer mounted behind the HTML sections.
  D1 will replace the placeholder sections with the six HTML story scenes.
*/

export default function ThemeTestPage() {
  return (
    <div className="relative">
      <StoryCanvasLoader />
      <div className="relative z-10">
        {/* 1. Paper surface: heading, text, buttons */}
        <section className="container-page flex flex-col gap-8 py-16">
        <MarqueeHeading as="h1" glow>
          Abhisarga 2027
        </MarqueeHeading>

        <p className="font-ticket text-center text-brown">
          11–13 March 2027 · IIIT Sri City
        </p>

        <p className="measure mx-auto text-center text-body">
          Body text on aged paper. This is DM Sans, set in ink on paper for calm
          reading. The heading above is Rozha One on a maroon marquee board with
          gold bulbs.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Button href="/">Skip to content</Button>
          <Button href="/" variant="secondary">
            Open the archive
          </Button>
          <Button href="https://example.com" variant="primary">
            External link
          </Button>
        </div>
      </section>

      {/* 2. Reach figures as stamp cards */}
      <section className="container-page flex flex-col gap-8 py-16">
        <MarqueeHeading>What Abhisarga 26 looked like</MarqueeHeading>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StampStat value="3500+" label="Registrations" />
          <StampStat value="3000+" label="Footfalls" />
          <StampStat value="70+" label="Institutes" />
          <StampStat value="₹8+ lakh" label="Prizes" />
        </div>
      </section>

      {/* 3. Posters with ticket stubs */}
      <section className="container-page flex flex-col gap-8 py-16">
        <MarqueeHeading>Now showing</MarqueeHeading>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <TicketCard
            title="Sample Tech Event"
            category="Tech"
            summary="A placeholder event with every detail filled in."
            href="/events/sample-tech-event"
            day={1}
            startTime="10:00 AM"
            venue="Main Auditorium"
          />
          <TicketCard
            title="Sample Non-Tech Event"
            category="Non-Tech"
            summary="A placeholder event with details still to come."
            href="/events/sample-non-tech-event"
          />
          <Card as="article" className="flex flex-col gap-3">
            <h3>A plain card</h3>
            <p>
              Cards are plain paper surfaces for general content, like the About
              page and FAQs.
            </p>
          </Card>
        </div>
      </section>

      {/* 4. Dark theatre surface with film strip edges */}
      <section className="surface-theatre">
        <div className="film-holes" aria-hidden="true" />
        <div className="container-page flex flex-col items-center gap-6 py-16 text-center">
          <h2>The blockbuster</h2>
          <p className="measure">
            Cream text on a dark theatre surface. Headings turn cream here, and
            links and focus rings turn gold.
          </p>
          <p className="font-heading text-display text-gold">₹2,00,000</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/" variant="gold">
              Hackathons
            </Button>
            <Link href="/">A link on dark</Link>
          </div>
        </div>
        <div className="film-holes" aria-hidden="true" />
      </section>

      {/* 5. Maroon band with bulbs */}
      <section className="surface-maroon">
        <div className="marquee-bulbs" aria-hidden="true" />
        <div className="container-page flex flex-col items-center gap-6 py-16 text-center">
          <h2>Title Sponsor: your brand</h2>
          <p className="measure">
            The closing scene. A gold button works here, a maroon one would
            vanish.
          </p>
          <Button href="/" variant="gold">
            Sponsor Abhisarga
          </Button>
        </div>
        <div className="marquee-bulbs" aria-hidden="true" />
      </section>
      </div>
    </div>
  );
}
