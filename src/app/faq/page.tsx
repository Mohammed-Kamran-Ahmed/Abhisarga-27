import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description: "Answers to common questions about Abhisarga 2027 are coming soon.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return <PlaceholderPage title="FAQ" message="Answers to common questions will be ready here soon." />;
}
