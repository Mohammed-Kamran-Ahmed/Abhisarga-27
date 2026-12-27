import type { Metadata } from "next";
import { HackathonFeature } from "@/components/hackathon/HackathonFeature";
import { HackathonRecap } from "@/components/hackathon/HackathonRecap";
import { MarqueeHeading } from "@/components/ui/MarqueeHeading";
import { StampStat } from "@/components/ui/StampStat";
import { formatRupees } from "@/lib/format";
import { getHackathons } from "@/lib/repo/hackathons";

/*
  /hackathon: 2027 as the feature, 2026 recaps below, on a dark theatre page.
  Data comes from lib/repo/hackathons (brochure facts for 2026).
*/

export const metadata: Metadata = {
  title: "Hackathons",
  description:
    "Hackathons at Abhisarga 2027, IIIT Sri City: details to be announced, plus a recap of Agentica 2.0, IdeaVerse and Cosmix from 2026.",
  alternates: { canonical: "/hackathon" },
};

export default async function HackathonPage() {
  const [upcoming, recaps] = await Promise.all([
    getHackathons(2027),
    getHackathons(2026),
  ]);

  const feature = upcoming[0];
  const totalPrize = recaps.reduce((sum, h) => sum + (h.prizePool ?? 0), 0);

  return (
    <div className="surface-theatre">
      <div className="container-page flex flex-col gap-16 py-16">
        <MarqueeHeading as="h1">Hackathons</MarqueeHeading>

        {feature ? <HackathonFeature hackathon={feature} /> : null}

        <section
          aria-labelledby="hackathon-recap-title"
          className="flex flex-col gap-8"
        >
          <h2 id="hackathon-recap-title" className="text-h1">
            Last year at Abhisarga 2026
          </h2>

          {recaps.length > 0 ? (
            <>
              <div className="grid gap-6 sm:grid-cols-2">
                <StampStat value={String(recaps.length)} label="Hackathons" />
                {totalPrize > 0 ? (
                  <StampStat
                    value={formatRupees(totalPrize)}
                    label="In hackathon prize pools"
                  />
                ) : null}
              </div>

              <div>
                {recaps.map((hackathon) => (
                  <HackathonRecap key={hackathon.slug} hackathon={hackathon} />
                ))}
              </div>
            </>
          ) : (
            <p>Recaps from last year are coming soon.</p>
          )}
        </section>
      </div>
    </div>
  );
}
