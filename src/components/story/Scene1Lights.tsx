import { Button } from "@/components/ui/Button";
import { HeroBackdrop } from "@/components/story/HeroBackdrop";
import { heroVideo } from "@/data/media-data";

/*
  Scene 1, "Lights, camera": the projector starts and the title appears.
  The text is plain server-rendered HTML (also the phone and reduced-motion
  version). HeroBackdrop adds the cursor-following light and, once the design
  team supplies it, a background video. The phoenix and wordmark SVG replace
  the text title when the assets arrive.
*/

export function Scene1Lights() {
  return (
    <section
      id="scene-lights"
      aria-labelledby="scene-lights-title"
      className="surface-theatre relative isolate touch-pan-y overflow-hidden"
    >
      <HeroBackdrop video={heroVideo ?? undefined} />

      <div className="container-page flex min-h-[85dvh] flex-col items-center justify-center gap-6 py-24 text-center">
        <p className="font-ticket text-sm tracking-widest text-gold">
          A FEATURE PRESENTATION
        </p>
        <h1 id="scene-lights-title" className="text-display">
          Abhisarga 2027
        </h1>
        <p className="font-heading text-h2 text-cream">
          Retro and Indian Cinema
        </p>
        <p className="font-ticket text-gold">
          11–13 March 2027 · IIIT Sri City
        </p>
        <Button href="#now-showing" variant="gold">
          Watch absolute cinema
        </Button>
      </div>
    </section>
  );
}
