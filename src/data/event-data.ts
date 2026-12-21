import type { EventInput } from "@/lib/schemas/event";

/*
  src/data/event-data.ts
  SAMPLE events (sample: true). Hidden in production, so the site shows
  "Coming soon" until real events are added. Replace with real records
  when the event list is final. Never add registration links that are not real.
  Times are 24-hour "HH:MM".
*/

export const events: EventInput[] = [
  {
    sample: true,
    slug: "sample-code-sprint",
    title: "Sample Code Sprint",
    track: "tech",
    category: "Coding",
    summary: "A placeholder timed coding contest.",
    description:
      "Placeholder description. Replace with the real event details.",
    day: 1,
    startTime: "10:00",
    venue: "Main Auditorium",
    rules: ["Placeholder rule one.", "Placeholder rule two."],
    status: "upcoming",
    registrationUrl: null,
  },
  {
    sample: true,
    slug: "sample-circuit-quest",
    title: "Sample Circuit Quest",
    track: "tech",
    category: "Electronics",
    summary: "A placeholder electronics challenge.",
    description:
      "Placeholder description. Replace with the real event details.",
    day: 2,
    startTime: "11:30",
    venue: "ECE Lab",
    rules: ["Placeholder rule."],
    status: "upcoming",
    registrationUrl: null,
  },
  {
    sample: true,
    slug: "sample-game-jam",
    title: "Sample Game Jam",
    track: "tech",
    category: "Gaming",
    summary: "A placeholder game-building event with no schedule yet.",
    description:
      "Placeholder description. Date, time and venue are still to be announced.",
    day: null,
    startTime: null,
    venue: null,
    rules: [],
    status: "tba",
    registrationUrl: null,
  },
  {
    sample: true,
    slug: "sample-tech-quiz",
    title: "Sample Tech Quiz",
    track: "tech",
    category: "Quiz",
    summary: "A placeholder quiz whose registration is already closed.",
    description:
      "Placeholder description. Replace with the real event details.",
    day: 3,
    startTime: "09:30",
    venue: "Seminar Hall",
    rules: ["Placeholder rule."],
    status: "closed",
    registrationUrl: null,
  },
  {
    sample: true,
    slug: "sample-dance-battle",
    title: "Sample Dance Battle",
    track: "non-tech",
    category: "Dance",
    summary: "A placeholder stage dance competition.",
    description:
      "Placeholder description. Replace with the real event details.",
    day: 2,
    startTime: "17:00",
    venue: "Open Air Stage",
    rules: ["Placeholder rule one.", "Placeholder rule two."],
    status: "upcoming",
    registrationUrl: null,
  },
  {
    sample: true,
    slug: "sample-open-mic",
    title: "Sample Open Mic",
    track: "non-tech",
    category: "Music",
    summary: "A placeholder evening of live music and poetry.",
    description:
      "Placeholder description. Replace with the real event details.",
    day: 3,
    startTime: "18:30",
    venue: "Open Air Stage",
    rules: [],
    status: "upcoming",
    registrationUrl: null,
  },
  {
    sample: true,
    slug: "sample-short-film",
    title: "Sample Short Film Contest",
    track: "non-tech",
    category: "Film",
    summary: "A placeholder short film screening with no schedule yet.",
    description:
      "Placeholder description. Date, time and venue are still to be announced.",
    day: null,
    startTime: null,
    venue: null,
    rules: [],
    status: "tba",
    registrationUrl: null,
  },
  {
    sample: true,
    slug: "sample-movie-quiz",
    title: "Sample Movie Quiz",
    track: "non-tech",
    category: "Quiz",
    summary: "A placeholder Indian cinema quiz.",
    description:
      "Placeholder description. Replace with the real event details.",
    day: 1,
    startTime: "15:00",
    venue: "Seminar Hall",
    rules: ["Placeholder rule."],
    status: "upcoming",
    registrationUrl: null,
  },
];
