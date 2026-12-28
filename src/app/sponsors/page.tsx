import type { Metadata } from "next";
import { Credits } from "@/components/sponsors/Credits";
import { LogoGrid } from "@/components/sponsors/LogoGrid";
import { LogoMarquee } from "@/components/sponsors/LogoMarquee";
import { Button } from "@/components/ui/Button";
import { MarqueeHeading } from "@/components/ui/MarqueeHeading";
import {
  getCurrentSponsors,
  getPreviousSponsors,
  getSponsorTiers,
} from "@/lib/repo/sponsors";

/*
  /sponsors — Current and previous sponsors. Owner: D2.
*/

export const metadata: Metadata = {
  title: "Sponsors",
  description:
    "Current and previous sponsors of Abhisarga, the techno-cultural fest of IIIT Sri City.",
  alternates: { canonical: "/sponsors" },
};

export default async function SponsorsPage() {
  const [currentSponsors, previousSponsors, tiers] = await Promise.all([
    getCurrentSponsors(2027),
    getPreviousSponsors(2027),
    getSponsorTiers(),
  ]);

  const allSponsors = [...currentSponsors, ...previousSponsors];

  return (
    <div className="flex flex-col gap-16 py-12">
      <section className="container-page flex flex-col items-center gap-6 text-center">
        <p className="font-ticket text-sm uppercase tracking-widest text-brown">
          11–13 March 2027 · IIIT Sri City
        </p>
        <MarqueeHeading as="h1" glow>
          Sponsors & Partners
        </MarqueeHeading>
        <p className="measure text-body">
          The brands and organisations supporting Abhisarga 2027 and past
          editions at IIIT Sri City.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button href="/sponsors/call">Sponsor Abhisarga</Button>
          <Button href="/archive" variant="secondary">
            Open the archive
          </Button>
        </div>
      </section>

      {allSponsors.length === 0 ? (
        <section className="container-page flex flex-col items-center gap-6 py-12 text-center">
          <MarqueeHeading>Credits still rolling</MarqueeHeading>
          <p className="measure text-body">
            Our 2027 sponsor lineup is being finalised. Partner with us to put
            your brand on the main marquee.
          </p>
          <Button href="/sponsors/call">Contact us</Button>
        </section>
      ) : (
        <>
          <section className="container-page flex flex-col gap-10">
            <LogoMarquee
              sponsors={allSponsors}
              label="Featured & previous sponsors"
            />
          </section>

          {currentSponsors.length > 0 ? (
            <section className="container-page flex flex-col gap-8">
              <MarqueeHeading>Abhisarga 2027 Sponsors</MarqueeHeading>
              <LogoGrid sponsors={currentSponsors} tiers={tiers} />
            </section>
          ) : null}

          {previousSponsors.length > 0 ? (
            <section className="container-page flex flex-col gap-8">
              <MarqueeHeading>Previous Sponsors</MarqueeHeading>
              <LogoGrid sponsors={previousSponsors} tiers={tiers} />
            </section>
          ) : null}

          <Credits sponsors={allSponsors} tiers={tiers} />
        </>
      )}

      <section className="surface-maroon">
        <div className="marquee-bulbs" aria-hidden="true" />
        <div className="container-page flex flex-col items-center gap-6 py-16 text-center">
          <h2>Title Sponsor: your brand</h2>
          <p className="measure">
            Explore sponsorship tiers, stage branding, and campus visibility for
            Abhisarga 2027.
          </p>
          <Button href="/sponsors/call" variant="gold">
            View sponsorship tiers
          </Button>
        </div>
        <div className="marquee-bulbs" aria-hidden="true" />
      </section>
    </div>
  );
}
