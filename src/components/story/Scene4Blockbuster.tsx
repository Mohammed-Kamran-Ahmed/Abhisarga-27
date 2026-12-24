import { Button } from "@/components/ui/Button";
import { MarqueeHeading } from "@/components/ui/MarqueeHeading";
import { formatRupees } from "@/lib/format";
import { getHackathons } from "@/lib/repo/hackathons";

/*
  Scene 4, "The blockbuster": last year's hackathons with prize pools as
  big marquee numbers. Plain HTML for now; the spinning reel is optional.
  Figures come from src/data/hackathon-data.ts (brochure facts).
*/

export async function Scene4Blockbuster() {
  const [recaps, upcoming] = await Promise.all([
    getHackathons(2026),
    getHackathons(2027),
  ]);

  return (
    <section
      id="scene-blockbuster"
      aria-labelledby="scene-blockbuster-title"
      className="surface-theatre relative isolate overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--color-brown),transparent_60%)] opacity-40"
      />

      <div className="container-page flex flex-col gap-10 py-20">
        <MarqueeHeading id="scene-blockbuster-title">
          The blockbuster
        </MarqueeHeading>

        <p className="measure mx-auto text-center text-body">
          Three hackathons led the bill at Abhisarga 2026, including a
          national-level AI hackathon. Prizes across the fest were worth ₹8+
          lakh.
        </p>

        {recaps.length > 0 ? (
          <ul className="grid gap-6 md:grid-cols-3">
            {recaps.map((h) => {
              const facts = [
                h.participants ? `${h.participants} participants` : null,
                h.durationHours ? `${h.durationHours}-hour` : null,
              ].filter(Boolean);

              return (
                <li
                  key={h.slug}
                  className="flex flex-col gap-3 rounded-sm border border-cream/20 p-6 text-center"
                >
                  <h3 className="text-2xl">{h.name}</h3>
                  {h.prizePool ? (
                    <>
                      <p className="font-heading text-h1 leading-none text-gold">
                        {formatRupees(h.prizePool)}
                      </p>
                      <p className="font-ticket text-sm">prize pool</p>
                    </>
                  ) : null}
                  <p className="text-base">{h.description}</p>
                  {facts.length > 0 ? (
                    <p className="font-ticket text-sm text-gold">
                      {facts.join(" · ")}
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-center">Hackathon details are coming soon.</p>
        )}

        {upcoming[0] ? (
          <p className="measure mx-auto text-center">
            <span className="font-ticket text-gold">2027: </span>
            {upcoming[0].description}
          </p>
        ) : null}

        <div className="flex justify-center">
          <Button href="/hackathon" variant="gold">
            Hackathons
          </Button>
        </div>
      </div>
    </section>
  );
}
