import { Button } from "@/components/ui/Button";
import { MarqueeHeading } from "@/components/ui/MarqueeHeading";

/*
  src/app/not-found.tsx
  Owner: D2 (foundation).
  Themed 404 from section 17: "The film has gone missing" -> Home.
*/

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60dvh] flex-col items-center justify-center gap-6 py-16 text-center">
      <p className="font-ticket text-sm uppercase tracking-widest text-brown">
        Reel 404 · Missing
      </p>
      <MarqueeHeading as="h1">The film has gone missing</MarqueeHeading>
      <p className="measure text-body">
        The page you are looking for is not in this reel or has moved to another
        screen.
      </p>
      <Button href="/">Home</Button>
    </section>
  );
}
