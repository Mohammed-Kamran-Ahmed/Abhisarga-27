import { formatRupees } from "@/lib/format";

/*
  PrizeBoard: a prize pool as a marquee number, on a maroon board with bulbs.
  Gold on maroon is allowed; never use gold text on paper.
*/

type Props = { amount: number; label?: string };

export function PrizeBoard({ amount, label = "prize pool" }: Props) {
  return (
    <div className="surface-maroon w-fit rounded-sm border-4 border-crimson text-center">
      <div className="marquee-bulbs" aria-hidden="true" />
      <div className="px-8 py-4">
        <p className="font-heading text-h1 leading-none text-gold">
          {formatRupees(amount)}
        </p>
        <p className="mt-1 font-ticket text-sm">{label}</p>
      </div>
      <div className="marquee-bulbs" aria-hidden="true" />
    </div>
  );
}
