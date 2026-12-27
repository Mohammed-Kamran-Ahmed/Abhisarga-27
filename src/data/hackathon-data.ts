import type { HackathonInput } from "@/lib/schemas/hackathon";

/*
  src/data/hackathon-data.ts
  The three 2026 recaps are real facts from the sponsorship brochure.
  The 2027 entry is a "to be announced" placeholder. Prize pools are in rupees.
*/

export const hackathons: HackathonInput[] = [
  {
    slug: "hackathon-2027",
    edition: 2027,
    name: "Abhisarga 2027 Hackathons",
    description: "Details of the 2027 hackathons will be announced soon.",
    prizePool: null,
    durationHours: null,
    status: "tba",
    timeline: [],
    rules: [],
    registrationUrl: null,
  },
  {
    slug: "agentica-2-0",
    edition: 2026,
    name: "Agentica 2.0",
    description:
      "A national-level AI hackathon where participants built real-world AI solutions across NLP, computer vision and multimodal AI, ending in a 60-hour finale.",
    prizePool: 200000,
    durationHours: 60,
    participants: "250+",
    status: "closed",
    timeline: [],
    rules: [],
    registrationUrl: null,
  },
  {
    slug: "ideaverse-26",
    edition: 2026,
    name: "IdeaVerse '26",
    description:
      "A pitching competition where participants proposed solutions to real-world challenges in technology, sustainability and digital transformation, with mentorship and networking.",
    prizePool: 180000,
    durationHours: null,
    participants: "70+",
    status: "closed",
    timeline: [],
    rules: [],
    registrationUrl: null,
  },
  {
    slug: "cosmix-26",
    edition: 2026,
    name: "Cosmix",
    description:
      "A 36-hour hackathon on space-tech and advanced computing, with mentorship and a focus on teamwork and real-world problem solving.",
    prizePool: 50000,
    durationHours: 36,
    participants: "80+",
    status: "closed",
    timeline: [],
    rules: [],
    registrationUrl: null,
  },
];
