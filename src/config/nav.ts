/*
  src/config/nav.ts
  Owner: D2 (foundation). One place for navigation links and contact details.
  Routes that are still "Coming soon" pages (merch, members, faq) are listed
  so the menu never changes when their content arrives.
*/

export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Events", href: "/events" },
  { label: "Hackathon", href: "/hackathon" },
  { label: "Archive", href: "/archive" },
  { label: "Sponsors", href: "/sponsors" },
  { label: "Merch", href: "/merch" },
  { label: "Members", href: "/members" },
] as const;

export const sponsorCta = {
  label: "Sponsor Abhisarga",
  href: "/sponsors/call",
} as const;

export const footerExtraLinks = [{ label: "FAQ", href: "/faq" }] as const;

/** Public sponsorship contact. Do not publish personal phone numbers here. */
export const contactEmail = "abhisarga.sponsorship@iiits.in";
