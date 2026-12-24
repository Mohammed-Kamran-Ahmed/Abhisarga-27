import Link from "next/link";
import { cx } from "@/lib/cx";

/*
  Button. Owner: D2 (foundation).
  Renders a <Link>/<a> when `href` is given, otherwise a <button>.
  Plain labels only, e.g. "Open the archive", not "Submit".
  Variants:
    primary   maroon fill, for paper surfaces
    secondary maroon outline, for paper surfaces
    gold      gold fill, for dark and maroon surfaces
*/

type Variant = "primary" | "secondary" | "gold";

const base =
  "inline-flex min-h-11 items-center justify-center rounded-sm px-6 py-2 " +
  "font-sans text-base font-semibold no-underline hover-lift";

const variants: Record<Variant, string> = {
  primary: "bg-maroon text-cream",
  secondary: "border-2 border-maroon bg-transparent text-maroon",
  gold: "bg-gold text-theatre",
};

type Shared = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
};

type AsLink = Shared & { href: string } & Omit<
    React.ComponentPropsWithoutRef<"a">,
    "href" | "className" | "children"
  >;

type AsButton = Shared & { href?: undefined } & Omit<
    React.ComponentPropsWithoutRef<"button">,
    "className" | "children"
  >;

export function Button(props: AsLink | AsButton) {
  const { variant = "primary", className, children, ...rest } = props;
  const classes = cx(base, variants[variant], className);

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest as Omit<AsLink, keyof Shared>;
    const external = /^https?:\/\//.test(href);

    // External links, mailto links and same-page jumps (#section) use a plain <a>, so the
    // browser handles them itself. Only real page changes use next/link.
    if (external || href.startsWith("#") || href.startsWith("mailto:")) {
      return (
        <a
          href={href}
          className={classes}
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          {...anchorProps}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const buttonProps = rest as Omit<AsButton, keyof Shared>;
  return (
    <button type="button" className={classes} {...buttonProps}>
      {children}
    </button>
  );
}