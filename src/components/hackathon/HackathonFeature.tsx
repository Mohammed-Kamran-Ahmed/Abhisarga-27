import Link from "next/link";
import { PrizeBoard } from "@/components/hackathon/PrizeBoard";
import { Button } from "@/components/ui/Button";
import type { Hackathon } from "@/lib/schemas/hackathon";

/*
  HackathonFeature: the upcoming edition as the main feature.
  While details are "tba" it says so plainly and shows no invented numbers.
*/

const statusLabel: Record<Hackathon["status"], string> = {
  tba: "To be announced",
  upcoming: "Coming up",
  open: "Registration open",
  closed: "Closed",
};

export function HackathonFeature({ hackathon: h }: { hackathon: Hackathon }) {
  const facts = [
    h.durationHours ? `${h.durationHours}-hour` : null,
    h.participants ? `${h.participants} participants` : null,
  ].filter(Boolean);
  const canRegister = h.registrationUrl !== null && h.status !== "closed";

  return (
    <section
      aria-labelledby="hackathon-feature-title"
      className="flex flex-col items-center gap-6 text-center"
    >
      <p className="rounded-sm border border-gold px-3 py-1 font-ticket text-sm text-gold">
        {statusLabel[h.status]}
      </p>

      <h2 id="hackathon-feature-title" className="text-h1">
        {h.name}
      </h2>

      <p className="measure text-body">{h.description}</p>

      {h.prizePool ? <PrizeBoard amount={h.prizePool} /> : null}

      {facts.length > 0 ? (
        <p className="font-ticket text-sm text-gold">{facts.join(" · ")}</p>
      ) : null}

      {canRegister ? (
        <Button href={h.registrationUrl!} variant="gold">
          Register for the hackathons
        </Button>
      ) : (
        <p className="measure">
          Registration opens once the details are announced.
        </p>
      )}

      <p>
        <Link href="/sponsors/call">Sponsor Abhisarga</Link>
      </p>
    </section>
  );
}
