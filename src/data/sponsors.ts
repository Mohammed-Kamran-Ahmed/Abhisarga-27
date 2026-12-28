import type { Sponsor, SponsorTier } from "@/lib/schemas/sponsor";

/*
  src/data/sponsors.ts
  Owner: D2. Local MVP sponsor tiers (section 7) and sample sponsor records.
  Sample records carry `sample: true` and are hidden in production.
*/

export const sponsorTiersData: SponsorTier[] = [
  {
    id: "title",
    name: "Title",
    rank: 1,
    amountInr: 2500000,
    benefits: [
      "Head or CEO honoured on stage",
      "Logos on certificates, invitations, and merchandise",
      "1-on-1 meetings",
      "Multi-platform exposure",
    ],
  },
  {
    id: "diamond",
    name: "Diamond",
    rank: 2,
    amountInr: 2000000,
    benefits: [
      "Standees",
      "Main stage or gate branding",
      "Promotional events",
    ],
  },
  {
    id: "platinum",
    name: "Platinum",
    rank: 3,
    amountInr: 1500000,
    benefits: [
      "Online meetings",
      "Participant database access",
      "After-movie feature",
    ],
  },
  {
    id: "gold",
    name: "Gold",
    rank: 4,
    amountInr: 1000000,
    benefits: [
      "Online media partner branding",
      "Formal event sponsor",
      "Goodies",
      "On-campus branding",
      "Stage backdrop",
    ],
  },
  {
    id: "silver",
    name: "Silver",
    rank: 5,
    amountInr: 500000,
    benefits: ["All Bronze benefits (no additions beyond Bronze)"],
  },
  {
    id: "bronze",
    name: "Bronze",
    rank: 6,
    amountInr: 300000,
    benefits: ["Website link", "Logo on social media"],
  },
  {
    id: "partners",
    name: "Partners",
    rank: 7,
    amountInr: 100000,
    benefits: ["Category list to be confirmed (TBA)"],
  },
];

export const sponsorsData: Sponsor[] = [
  {
    id: "sample-partner-alpha",
    name: "Sample Partner Alpha",
    edition: 2026,
    tierId: "gold",
    category: "Previous Edition Partner (Sample)",
    logo: {
      src: "/globe.svg",
      alt: "Sample Partner Alpha placeholder logo",
      width: 120,
      height: 120,
    },
    sample: true,
  },
  {
    id: "sample-partner-beta",
    name: "Sample Partner Beta",
    edition: 2026,
    tierId: "silver",
    category: "Previous Edition Partner (Sample)",
    logo: {
      src: "/window.svg",
      alt: "Sample Partner Beta placeholder logo",
      width: 120,
      height: 120,
    },
    sample: true,
  },
  {
    id: "sample-partner-gamma",
    name: "Sample Partner Gamma",
    edition: 2025,
    tierId: "bronze",
    category: "Previous Edition Partner (Sample)",
    logo: {
      src: "/file.svg",
      alt: "Sample Partner Gamma placeholder logo",
      width: 120,
      height: 120,
    },
    sample: true,
  },
];
