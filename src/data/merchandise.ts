import type { Merchandise } from "@/lib/schemas/merchandise";

/*
  src/data/merchandise.ts
  Owner: D2. Local MVP sample merchandise records (hidden in production).
*/

export const merchandiseData: Merchandise[] = [
  {
    id: "abhisarga-27-tee",
    name: "Abhisarga ’27 Classic Tee (Sample)",
    description:
      "Placeholder merchandise item. Official Abhisarga 2027 merch drops soon.",
    priceInr: null,
    images: [
      {
        src: "/window.svg",
        alt: "Abhisarga 2027 merchandise preview placeholder",
        width: 400,
        height: 400,
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    availability: "coming-soon",
    orderUrl: null,
    sample: true,
  },
];
