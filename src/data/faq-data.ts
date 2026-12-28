import type { FAQ } from "@/lib/schemas/community";

/*
  src/data/faq-data.ts
  Home page FAQs, drafted from the sponsorship brochure.
  TODO: the organising team should review every answer, especially
  "Who can take part?" and "How do I register?", before the site goes public.
*/

export const faqs: FAQ[] = [
  {
    id: "when-and-where",
    question: "When and where is Abhisarga 2027?",
    answer:
      "Abhisarga 2027 runs from 11 to 13 March 2027 at IIIT Sri City in Sri City, Andhra Pradesh, about 50 km north of Chennai.",
    category: "general",
    featured: true,
    order: 1,
  },
  {
    id: "what-is-abhisarga",
    question: "What is Abhisarga?",
    answer:
      "Abhisarga is the annual techno-cultural fest of IIIT Sri City. The 2027 edition takes its theme from Retro and Indian cinema, with technology and culture events across three days.",
    category: "general",
    featured: true,
    order: 2,
  },
  {
    id: "who-can-take-part",
    question: "Who can take part?",
    answer:
      "In 2026, participants came from more than 70 institutes across India. Details for each event, including who can enter, will be on its page once announced.",
    category: "participation",
    featured: true,
    order: 3,
  },
  {
    id: "how-to-register",
    question: "How do I register for an event?",
    answer:
      "Each event page will link to its registration once it opens. Until then, the page says the box office opens soon.",
    category: "participation",
    featured: true,
    order: 4,
  },
  {
    id: "how-to-sponsor",
    question: "How can my company sponsor Abhisarga?",
    answer:
      "Sponsorship runs from ₹1 lakh for partners up to ₹25 lakh for the title sponsor. See the sponsor page for tiers and benefits, or write to abhisarga.sponsorship@iiits.in.",
    category: "sponsorship",
    featured: true,
    order: 5,
  },
];
