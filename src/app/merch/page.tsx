import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

/*
  /merch — Coming soon placeholder for MVP. Owner: D2.
*/

export const metadata: Metadata = {
  title: "Merchandise",
  description: "Official Abhisarga 2027 merchandise is coming soon.",
  alternates: { canonical: "/merch" },
};

export default function MerchPage() {
  return (
    <PlaceholderPage
      title="Merchandise"
      message="The counter opens soon. Official Abhisarga 2027 merchandise will be available here."
      action={{ label: "Back to home", href: "/" }}
    />
  );
}
