import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function FinaleSponsor() {
  return (
    <div className="story-finale-sponsor">
      <p className="font-ticket text-cream">Title sponsor: your brand here</p>
      <p className="max-w-[52ch] text-sm text-cream">
        Put your name in lights at Abhisarga 2027. Partnerships start at ₹1 lakh,
        and title sponsorship is ₹25 lakh.
      </p>
      <Button href="/sponsors/call">Sponsor Abhisarga</Button>
    </div>
  );
}

export function SponsorMarquee() {
  return <div className="story-sponsor surface-maroon rounded-sm border-4 border-crimson p-6 text-center text-cream">
    <p className="font-ticket text-lg">Title Sponsor</p>
    <p className="font-heading text-display text-gold [text-shadow:0_2px_12px_var(--color-gold)]">Your brand here</p>
    <Link className="ab-btn" href="/sponsors/call">Sponsor Abhisarga</Link>
  </div>;
}
