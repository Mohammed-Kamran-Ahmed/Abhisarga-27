import { Button } from "@/components/ui/Button";

/*
  Scene 1, "Lights, camera": the projector starts and the title appears.
  Plain server-rendered HTML (also the phone and reduced-motion version).
  The beam is decorative CSS. The phoenix and wordmark SVG replace the
  text title when the assets arrive.
*/

export function Scene1Lights() {
  return (
    <section
      id="scene-lights"
      aria-labelledby="scene-lights-title"
      className="surface-theatre relative isolate overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-full w-full max-w-4xl bg-gradient-to-b from-cream to-transparent opacity-20 [clip-path:polygon(44%_0,56%_0,100%_100%,0_100%)]"
      />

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
          Watch Absolute Cinema
        </Button>
      </div>
    </section>
  );
}
