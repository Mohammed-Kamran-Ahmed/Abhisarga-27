import type { SponsorTier } from "@/lib/schemas/sponsor";
import { Card } from "@/components/ui/Card";

/*
  TierComparison. Owner: D2.
  Desktop/tablet: structured benefit table for all 7 sponsorship tiers.
  Mobile (< 768px): collapses into one Card per tier.
*/

function formatLakhs(amountInr: number): string {
  const lakhs = amountInr / 100000;
  return `₹${lakhs} lakh`;
}

export function TierComparison({ tiers }: { tiers: SponsorTier[] }) {
  return (
    <>
      {/* Desktop & tablet table */}
      <div className="hidden overflow-x-auto rounded-sm border-2 border-maroon/25 bg-paper-light md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b-2 border-maroon/25 bg-maroon text-cream">
              <th className="px-6 py-4 font-heading text-lg font-normal">
                Tier
              </th>
              <th className="px-6 py-4 font-heading text-lg font-normal">
                Contribution
              </th>
              <th className="px-6 py-4 font-heading text-lg font-normal">
                Benefits Added (Cumulative Upwards)
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-maroon/15">
            {tiers.map((tier) => (
              <tr key={tier.id} className="align-top">
                <td className="px-6 py-4 font-heading text-xl text-maroon">
                  {tier.name}
                </td>
                <td className="whitespace-nowrap px-6 py-4 font-ticket text-base font-bold text-ink">
                  {formatLakhs(tier.amountInr)}
                </td>
                <td className="px-6 py-4">
                  <ul className="flex list-disc flex-col gap-1 pl-5 text-sm text-ink">
                    {tier.benefits.map((benefit) => (
                      <li key={benefit}>{benefit}</li>
                    ))}
                  </ul>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="flex flex-col gap-4 md:hidden">
        {tiers.map((tier) => (
          <Card key={tier.id} as="article" className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-4 border-b border-maroon/15 pb-3">
              <h3 className="font-heading text-2xl text-maroon">{tier.name}</h3>
              <span className="font-ticket text-base font-bold text-ink">
                {formatLakhs(tier.amountInr)}
              </span>
            </div>
            <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm text-ink">
              {tier.benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </>
  );
}
