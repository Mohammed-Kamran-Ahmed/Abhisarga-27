import { Button } from "@/components/ui/Button";
import { MarqueeHeading } from "@/components/ui/MarqueeHeading";
import { getEvents } from "@/lib/repo/events";
import type { Track } from "@/lib/schemas/event";

/*
  Scene 3, "Now showing": Tech and Non-Tech posters under marquee lights.
  Counts come from the repo, so they follow the data automatically.
*/

const tracks: { track: Track; title: string; blurb: string }[] = [
  {
    track: "tech",
    title: "Tech",
    blurb: "Coding contests, electronics challenges, quizzes and hackathons.",
  },
  {
    track: "non-tech",
    title: "Non-Tech",
    blurb: "Dance, music, film and stage events for every taste.",
  },
];

export async function Scene3NowShowing() {
  const counts = await Promise.all(
    tracks.map(async (t) => (await getEvents(t.track)).length),
  );

  return (
    <section
      id="now-showing"
      aria-labelledby="now-showing-title"
      className="container-page flex flex-col gap-10 py-20"
    >
      <MarqueeHeading id="now-showing-title">Now showing</MarqueeHeading>

      <div className="grid gap-6 md:grid-cols-2">
        {tracks.map((t, i) => (
          <article
            key={t.track}
            className="surface-maroon rounded-sm border-4 border-crimson"
          >
            <div className="marquee-bulbs" aria-hidden="true" />
            <div className="flex flex-col gap-3 p-6 text-center">
              <h3 className="text-h2">{t.title}</h3>
              <p>{t.blurb}</p>
              <p className="font-ticket text-gold">
                {counts[i] > 0
                  ? `${counts[i]} events on the bill`
                  : "Events coming soon"}
              </p>
            </div>
            <div className="marquee-bulbs" aria-hidden="true" />
          </article>
        ))}
      </div>

      <div className="flex justify-center">
        <Button href="/events">See events</Button>
      </div>
    </section>
  );
}
