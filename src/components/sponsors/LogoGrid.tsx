import Image from "next/image";
import type { Sponsor, SponsorTier } from "@/lib/schemas/sponsor";
import { Card } from "@/components/ui/Card";

/*
  LogoGrid. Owner: D2.
  Responsive grid of sponsor cards with edition, tier/category, and sample badge.
*/

type Props = {
  sponsors: Sponsor[];
  tiers: SponsorTier[];
};

export function LogoGrid({ sponsors, tiers }: Props) {
  const tierMap = new Map(tiers.map((t) => [t.id, t.name]));

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {sponsors.map((sponsor) => {
        const tierName = sponsor.tierId ? tierMap.get(sponsor.tierId) : null;
        return (
          <Card
            key={sponsor.id}
            as="article"
            className="flex flex-col items-start gap-4"
          >
            <div className="flex w-full items-center justify-between gap-2">
              <span className="font-ticket text-xs uppercase tracking-wider text-brown">
                Edition {sponsor.edition}
                {tierName ? ` · ${tierName}` : ""}
              </span>
              {sponsor.sample ? (
                <span className="rounded-sm border border-maroon/30 bg-paper px-2 py-0.5 font-ticket text-xs text-maroon">
                  Sample
                </span>
              ) : null}
            </div>

            <div className="flex h-24 w-full items-center justify-center rounded-sm bg-paper p-4">
              <Image
                src={sponsor.logo.src}
                alt={sponsor.logo.alt}
                width={sponsor.logo.width}
                height={sponsor.logo.height}
                sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw"
                className="max-h-16 w-auto object-contain"
              />
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="font-heading text-xl text-maroon">
                {sponsor.name}
              </h3>
              {sponsor.category ? (
                <p className="text-sm text-brown">{sponsor.category}</p>
              ) : null}
            </div>

            {sponsor.url ? (
              <a
                href={sponsor.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto font-sans text-sm font-medium text-maroon underline-offset-4"
              >
                Visit sponsor
              </a>
            ) : null}
          </Card>
        );
      })}
    </div>
  );
}
