import { BentoGallery } from "@/components/cinema/BentoGallery";
import { Button } from "@/components/ui/Button";
import { MarqueeHeading } from "@/components/ui/MarqueeHeading";
import { getPhotos } from "@/lib/repo/archive";

/*
  Scene 2, "Flashback '26": a bento grid of last year's photos, no scrolling.
  Photos come from the archive data, so the real '26 photos appear here
  automatically once they are added there. The reach figures live on /about
  and /archive/2026 instead of repeating here.
*/

export async function Scene2Flashback() {
  const photos = await getPhotos(2026);

  return (
    <section
      id="scene-flashback"
      aria-labelledby="scene-flashback-title"
      className="container-page flex flex-col gap-10 py-20"
    >
      <MarqueeHeading id="scene-flashback-title">
        Flashback to 2026
      </MarqueeHeading>

      <BentoGallery photos={photos} />

      <div className="flex justify-center">
        <Button href="/archive">Open the archive</Button>
      </div>
    </section>
  );
}
