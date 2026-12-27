import type { Metadata } from "next";
import { EventsIndex } from "@/components/events/EventsIndex";

export const metadata: Metadata = {
  title: "Non-Tech events",
  description:
    "Dance, music, film and stage events at Abhisarga 2027, IIIT Sri City.",
  alternates: { canonical: "/events/non-tech" },
};

export default function NonTechEventsPage() {
  return <EventsIndex track="non-tech" />;
}
