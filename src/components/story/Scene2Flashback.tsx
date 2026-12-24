import { FilmStrip, type Frame } from "@/components/cinema/FilmStrip";
import { Button } from "@/components/ui/Button";
import { MarqueeHeading } from "@/components/ui/MarqueeHeading";
import { StampStat } from "@/components/ui/StampStat";

/*
  Scene 2, "Flashback '26": film strip of last year's photos and the reach
  figures. Replace the placeholder frames with real '26 photos.
  TODO: confirm the figures with the organising team before any sponsor demo.
*/

const frames: Frame[] = [
  { label: "Photo from Abhisarga 2026: coming soon" },
  { label: "Photo from Abhisarga 2026: coming soon 2" },
  { label: "Photo from Abhisarga 2026: coming soon 3" },
  { label: "Photo from Abhisarga 2026: coming soon 4" },
  { label: "Photo from Abhisarga 2026: coming soon 5" },
];

export function Scene2Flashback() {
  return (
    <section
      id="scene-flashback"
      aria-labelledby="scene-flashback-title"
      className="container-page flex flex-col gap-10 py-20"
    >
      <MarqueeHeading id="scene-flashback-title">
        Flashback to 2026
      </MarqueeHeading>

      <FilmStrip frames={frames} label="Photos from Abhisarga 2026" />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StampStat value="3500+" label="Registrations" />
        <StampStat value="3000+" label="Footfalls" />
        <StampStat value="70+" label="Institutes" />
        <StampStat value="₹8+ lakh" label="Prizes" />
      </div>

      <div className="flex justify-center">
        <Button href="/archive">Open the archive</Button>
      </div>
    </section>
  );
}
