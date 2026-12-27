/*
  src/config/site.ts
  Owner: D2 (foundation).
  Single source of truth for fest identity, contact, and navigation links.
*/

export const siteConfig = {
  name: "Abhisarga 2027",
  shortName: "Abhisarga ’27",
  tagline: "Abhisarga: The Feature Presentation",
  dates: "11–13 March 2027",
  venue: "IIIT Sri City",
  sponsorEmail: "abhisarga.sponsorship@iiits.in",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  navLinks: [
    { label: "About", href: "/about" },
    { label: "Events", href: "/events" },
    { label: "Hackathon", href: "/hackathon" },
    { label: "Archive", href: "/archive" },
    { label: "Sponsors", href: "/sponsors" },
    { label: "Merch", href: "/merch" },
    { label: "Members", href: "/members" },
  ],
  footerLinks: [
    { label: "Events", href: "/events" },
    { label: "Hackathon", href: "/hackathon" },
    { label: "Sponsors", href: "/sponsors" },
    { label: "Sponsor Call", href: "/sponsors/call" },
    { label: "Archive", href: "/archive" },
    { label: "About", href: "/about" },
    { label: "Merch", href: "/merch" },
    { label: "Members", href: "/members" },
    { label: "FAQ", href: "/faq" },
  ],
} as const;
