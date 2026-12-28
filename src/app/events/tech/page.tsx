import type { Metadata } from "next";
import { EventsIndex } from "@/components/events/EventsIndex";

export const metadata: Metadata = {
  title: "Tech events",
  description:
    "Coding contests, electronics challenges and quizzes at Abhisarga 2027, IIIT Sri City.",
  alternates: { canonical: "/events/tech" },
};

export default function TechEventsPage() {
  return <EventsIndex track="tech" />;
}
