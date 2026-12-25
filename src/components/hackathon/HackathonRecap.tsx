import { PrizeBoard } from "@/components/hackathon/PrizeBoard";
import type { Hackathon } from "@/lib/schemas/hackathon";

/*
  HackathonRecap: one past hackathon. Name, summary and facts on the left,
  the prize pool as a marquee number on the right (stacked on phones).
  Timeline and rules only render when the data has them.
*/

export function HackathonRecap({ hackathon: h }: { hackathon: Hackathon }) {
  const facts = [
    h.participants ? `${h.participants} participants` : null,
    h.durationHours ? `${h.durationHours}-hour` : null,
  ].filter(Boolean);

  return (
    <article className="grid items-center gap-6 border-b border-cream/20 py-8 md:grid-cols-[1fr_auto]">
      <div className="flex flex-col gap-3">
        <h3 className="text-h2">{h.name}</h3>
        <p className="measure">{h.description}</p>

        {facts.length > 0 ? (
          <p className="font-ticket text-sm text-gold">{facts.join(" · ")}</p>
        ) : null}

        {h.timeline.length > 0 ? (
          <ol className="flex flex-col gap-1 text-base">
            {h.timeline.map((step) => (
              <li key={step.label}>
                <span className="font-ticket text-gold">
                  {step.at ?? "To be announced"}
                </span>{" "}
                {step.label}
              </li>
            ))}
          </ol>
        ) : null}

        {h.rules.length > 0 ? (
          <ul className="measure list-disc space-y-1 pl-6 text-base">
            {h.rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        ) : null}
      </div>

      {h.prizePool ? (
        <div className="mx-auto md:mx-0">
          <PrizeBoard amount={h.prizePool} />
        </div>
      ) : null}
    </article>
  );
}

