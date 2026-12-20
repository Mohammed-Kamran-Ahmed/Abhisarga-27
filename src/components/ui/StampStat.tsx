import { cx } from "@/lib/cx";

/*
  StampStat: one reach figure on a stamp-edged card.
  Example: <StampStat value="3500+" label="Registrations" />
*/

type Props = { value: string; label: string; className?: string };

export function StampStat({ value, label, className }: Props) {
  return (
    <div
      className={cx(
        "stamp-card flex flex-col items-center gap-1 px-6 py-8 text-center",
        className,
      )}
    >
      <p className="font-heading text-h1 leading-none text-maroon">{value}</p>
      <p className="font-ticket text-base text-brown">{label}</p>
    </div>
  );
}
