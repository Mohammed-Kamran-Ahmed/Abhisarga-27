import type { Metadata } from "next";
import { EventsIndex } from "@/components/events/EventsIndex";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Tech and non-tech events at Abhisarga 2027, the techno-cultural fest of IIIT Sri City, 11-13 March 2027.",
  alternates: { canonical: "/events" },
};

export default function EventsPage() {
  return <EventsIndex />;
}
