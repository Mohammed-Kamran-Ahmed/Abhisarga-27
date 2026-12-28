import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

export const metadata: Metadata = {
  title: "Members",
  description: "Abhisarga member information is coming soon.",
  alternates: { canonical: "/members" },
};

export default function MembersPage() {
  return <PlaceholderPage title="Members" message="Member information and updates will be ready here soon." />;
}
