import type { GuestInput } from "@/lib/schemas/community";

/*
  src/data/guest-data.ts
  The 2026 guest talk speakers, as printed in the sponsorship brochure.
  No photos yet: add them only with the speakers' permission.
*/

export const guests: GuestInput[] = [
  {
    id: "santanu-bhattacharya",
    name: "Santanu Bhattacharya",
    title: "IISER Tirupati Director",
    edition: 2026,
    order: 1,
  },
  {
    id: "padmakumar-e-s",
    name: "Padmakumar E.S.",
    title: "SHAR Director",
    edition: 2026,
    order: 2,
  },
  {
    id: "gajendra-purohit",
    name: "Gajendra Purohit",
    title: "Mathematician, Educator, Motivational Speaker",
    edition: 2026,
    order: 3,
  },
  {
    id: "dheenanath",
    name: "DheenaNath",
    title: "Building Station S, The Startup Studio",
    edition: 2026,
    order: 4,
  },
  {
    id: "dr-karthik-ramesh",
    name: "Dr. Karthik Ramesh",
    title: "CEO, Middle East & Group CGO, Tabhi Middle East",
    edition: 2026,
    order: 5,
  },
];
