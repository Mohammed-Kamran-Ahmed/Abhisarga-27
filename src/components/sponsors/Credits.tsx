import type { Sponsor, SponsorTier } from "@/lib/schemas/sponsor";

/*
  Credits. Owner: D2.
  Cinema end-credits roll on dark theatre surface with film-strip edges.
*/

type Props = {
  sponsors: Sponsor[];
  tiers: SponsorTier[];
};

export function Credits({ sponsors, tiers }: Props) {
  if (sponsors.length === 0) return null;

  const tierMap = new Map(tiers.map((t) => [t.id, t.name]));

  return (
    <section className="surface-theatre">
      <div className="film-holes" aria-hidden="true" />
      <div className="container-page flex flex-col items-center gap-8 py-16 text-center">
        <p className="font-ticket text-xs uppercase tracking-widest text-gold">
          End Credits
        </p>
        <h2 className="font-heading text-h2 text-cream">
          Partners Who Made Previous Reels Possible
        </h2>
        <ul className="flex w-full max-w-2xl flex-col divide-y divide-gold/20">
          {sponsors.map((sponsor) => {
            const tierName = sponsor.tierId
              ? tierMap.get(sponsor.tierId)
              : null;
            return (
              <li
                key={sponsor.id}
                className="flex flex-col items-center justify-between gap-1 py-4 sm:flex-row sm:text-left"
              >
                <span className="font-heading text-xl text-cream">
                  {sponsor.name}
                  {sponsor.sample ? " (Sample)" : ""}
                </span>
                <span className="font-ticket text-xs text-gold">
                  {sponsor.edition}
                  {tierName ? ` · ${tierName}` : ""}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="film-holes" aria-hidden="true" />
    </section>
  );
}
