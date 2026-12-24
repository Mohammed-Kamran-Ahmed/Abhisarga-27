import { cx } from "@/lib/cx";

/*
  MarqueeHeading: page headings as a maroon marquee board with bulbs.
  Use one per page as the <h1>; use "h2" for section headings.
  Bulbs are decorative and hidden from screen readers.
*/

type Props = {
  as?: "h1" | "h2" | "h3";
  /** Lets a section point at its heading with aria-labelledby. */
  id?: string;
  children: React.ReactNode;
  /** Slow bulb glow. Off by default; always disabled under reduced motion. */
  glow?: boolean;
  className?: string;
};

export function MarqueeHeading({
  as: Tag = "h2",
  id,
  children,
  glow = false,
  className,
}: Props) {
  const bulbs = cx("marquee-bulbs", glow && "bulbs-glow");

  return (
    <div
      className={cx(
        "surface-maroon rounded-sm border-4 border-crimson px-4 py-3 md:px-6",
        className,
      )}
    >
      <div className={bulbs} aria-hidden="true" />
      <Tag id={id} className="py-4 text-center">
        {children}
      </Tag>
      <div className={bulbs} aria-hidden="true" />
    </div>
  );
}
