import type { Metadata } from "next";
import { LogoGrid } from "@/components/sponsors/LogoGrid";
import { TierComparison } from "@/components/sponsors/TierComparison";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { MarqueeHeading } from "@/components/ui/MarqueeHeading";
import { siteConfig } from "@/config/site";
import { getPreviousSponsors, getSponsorTiers } from "@/lib/repo/sponsors";

/*
  /sponsors/call — Sponsorship tiers, benefits, previous sponsors, contact, brochure.
  Owner: D2.
  Note: Unconfirmed '26 reach figures are intentionally omitted per user direction.
*/

export const metadata: Metadata = {
  title: "Sponsor Call",
  description:
    "Partner with Abhisarga 2027 at IIIT Sri City. View sponsorship tiers, benefits, and contact details.",
  alternates: { canonical: "/sponsors/call" },
};

export default async function SponsorCallPage() {
  const [tiers, previousSponsors] = await Promise.all([
    getSponsorTiers(),
    getPreviousSponsors(2027),
  ]);

  return (
    <div className="flex flex-col gap-16 py-12">
      <section className="container-page flex flex-col items-center gap-6 text-center">
        <p className="font-ticket text-sm uppercase tracking-widest text-brown">
          {siteConfig.dates} · {siteConfig.venue}
        </p>
        <MarqueeHeading as="h1" glow>
          Sponsor Abhisarga 2027
        </MarqueeHeading>
        <p className="measure text-body">
          Put your brand in lights at IIIT Sri City’s annual techno-cultural
          fest. Benefits accumulate upwards across every tier.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button href={`mailto:${siteConfig.sponsorEmail}`}>
            Email sponsorship team
          </Button>
          <Button href="/archive" variant="secondary">
            See what ’26 looked like
          </Button>
        </div>
      </section>

      <section className="container-page flex flex-col gap-8">
        <MarqueeHeading>Sponsorship Tiers</MarqueeHeading>
        <p className="measure text-body">
          Seven tiers from Partners (₹1 lakh, category list TBA) up to Title
          Sponsor (₹25 lakh). Each tier includes all benefits from the tiers
          below it.
        </p>
        <TierComparison tiers={tiers} />
      </section>

      {previousSponsors.length > 0 ? (
        <section className="container-page flex flex-col gap-8">
          <MarqueeHeading>Previous Sponsors</MarqueeHeading>
          <LogoGrid sponsors={previousSponsors} tiers={tiers} />
        </section>
      ) : null}

      <section className="container-page grid gap-6 md:grid-cols-2">
        <Card as="article" className="flex flex-col items-start gap-4">
          <p className="font-ticket text-xs uppercase tracking-widest text-brown">
            Direct Contact
          </p>
          <h2 className="font-heading text-2xl text-maroon">
            Speak with our sponsorship team
          </h2>
          <p className="text-body">
            Reach out to discuss custom packages, on-campus activations, or
            partner categories.
          </p>
          <Button href={`mailto:${siteConfig.sponsorEmail}`}>
            {siteConfig.sponsorEmail}
          </Button>
        </Card>

        <Card as="article" className="flex flex-col items-start gap-4">
          <p className="font-ticket text-xs uppercase tracking-widest text-brown">
            Sponsorship Brochure
          </p>
          <h2 className="font-heading text-2xl text-maroon">
            Abhisarga 2027 Deck
          </h2>
          <p className="text-body">
            The updated PDF brochure is being finalised with corrected partner
            categories and contact details. Request the latest copy directly by
            email.
          </p>
          <Button
            href={`mailto:${siteConfig.sponsorEmail}?subject=Abhisarga%202027%20Sponsorship%20Brochure%20Request`}
            variant="secondary"
          >
            Request brochure PDF
          </Button>
        </Card>
      </section>
    </div>
  );
}
