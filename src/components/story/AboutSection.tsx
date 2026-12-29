import Image from "next/image";
import { MarqueeHeading } from "@/components/ui/MarqueeHeading";
import { aboutImage } from "@/data/media-data";

/*
  About, on the home page just below the hero (id="about").
  Text on the left, image on the right (stacked on phones).
  Facts are from the sponsorship brochure only. Replace the image in
  src/data/media-data.ts with a real photo.
*/

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="container-page flex flex-col gap-10 py-20"
    >
      <MarqueeHeading id="about-title">About Abhisarga</MarqueeHeading>

      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <p className="measure">
            IIIT Sri City is an Institute of National Importance in Sri City,
            Andhra Pradesh, about 50 km north of Chennai. It offers
            undergraduate programmes in Computer Science and Engineering,
            Electronics and Communication Engineering, and Artificial
            Intelligence and Data Science.
          </p>
          <p className="measure">
            Abhisarga is its annual techno-cultural fest. The 2026 edition
            brought participants from across India together for three days of
            technology, culture and entertainment, with more than 180 students
            working behind the scenes.
          </p>
          <p className="measure">
            Abhisarga 2027 takes its theme from Retro and Indian cinema, and
            runs from 11 to 13 March 2027.
          </p>
        </div>

        <div className="img-zoom relative aspect-[4/3] w-full overflow-hidden rounded-sm border-2 border-brown/40">
          <Image
            src={aboutImage.src}
            alt={aboutImage.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
