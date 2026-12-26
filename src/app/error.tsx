"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { MarqueeHeading } from "@/components/ui/MarqueeHeading";

/*
  src/app/error.tsx
  Owner: D2 (foundation).
  Themed error boundary from section 17: "Projector trouble" -> Retry.
*/

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="container-page flex min-h-[60dvh] flex-col items-center justify-center gap-6 py-16 text-center">
      <p className="font-ticket text-sm uppercase tracking-widest text-brown">
        Intermission · Error
      </p>
      <MarqueeHeading as="h1">Projector trouble</MarqueeHeading>
      <p className="measure text-body">
        Something went wrong while loading this scene. Please try again.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Button onClick={reset}>Retry</Button>
        <Button href="/" variant="secondary">
          Home
        </Button>
      </div>
    </section>
  );
}
