import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { MarqueeHeading } from "@/components/ui/MarqueeHeading";
import { StampStat } from "@/components/ui/StampStat";
import { getGuests } from "@/lib/repo/guests";

/*
  /about: the institute, the fest story, the 2026 reach and the guest talks.
  Facts come from the sponsorship brochure only. Do not add claims that are
  not in it. TODO: confirm the reach figures with the organising team; they
  match the home page (Scene2Flashback), so change both together.
*/

export const metadata: Metadata = {
  title: "About",
  description:
    "About IIIT Sri City and Abhisarga, its annual techno-cultural fest. Abhisarga 2027 runs 11-13 March 2027 with the theme Retro and Indian Cinema.",
  alternates: { canonical: "/about" },
};

const instituteFacts = [
  {
    label: "Location",
    value: "Sri City, Andhra Pradesh, about 50 km north of Chennai",
  },
  {
    label: "Status",
    value: "Institute of National Importance, under an Act of Parliament",
  },
  {
    label: "Undergraduate programmes",
    value:
      "Computer Science and Engineering; Electronics and Communication Engineering; Artificial Intelligence and Data Science",
  },
];

export default async function AboutPage() {
  const guests = await getGuests(2026);

  return (
    <div className="container-page flex flex-col gap-16 py-16">
      <MarqueeHeading as="h1">About Abhisarga</MarqueeHeading>

      <section
        aria-labelledby="about-institute"
        className="grid gap-8 lg:grid-cols-2"
      >
        <div className="flex flex-col gap-4">
          <h2 id="about-institute" className="text-h2">
            The institute
          </h2>
          <p className="measure">
            The Indian Institute of Information Technology Sri City (IIIT Sri
            City) is an Institute of National Importance, established under an
            Act of Parliament. It offers undergraduate programmes with a focus
            on technical education, innovation and research.
          </p>
        </div>

        <Card>
          <dl className="flex flex-col gap-4">
            {instituteFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-ticket text-sm text-brown">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </section>

      <section aria-labelledby="about-fest" className="flex flex-col gap-4">
        <h2 id="about-fest" className="text-h2">
          The fest
        </h2>
        <p className="measure">
          Abhisarga is the annual techno-cultural fest of IIIT Sri City. The
          2026 edition ran from 26 to 28 March 2026 and brought participants
          from across India together for three days of technology, culture and
          entertainment.
        </p>
        <p className="measure">
          More than 180 students worked behind the scenes to put on hackathons,
          competitions, performances and hands-on activities that celebrated
          innovation, creativity and teamwork. The 2026 edition set a new
          benchmark for the editions to come.
        </p>
        <p className="measure">
          Abhisarga 2027 takes its theme from Retro and Indian cinema, and runs
          from 11 to 13 March 2027.
        </p>
      </section>

      <section aria-labelledby="about-numbers" className="flex flex-col gap-8">
        <h2 id="about-numbers" className="text-h2">
          Abhisarga 2026 in numbers
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StampStat value="3500+" label="Registrations" />
          <StampStat value="3000+" label="Footfalls" />
          <StampStat value="70+" label="Institutes" />
          <StampStat value="₹8+ lakh" label="Prizes" />
        </div>
        <p>The fest also reached more than 2,50,000 impressions online.</p>
      </section>

      <section aria-labelledby="about-guests" className="flex flex-col gap-8">
        <h2 id="about-guests" className="text-h2">
          Guest talks, 2026
        </h2>
        {guests.length > 0 ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {guests.map((guest) => (
              <Card as="li" key={guest.id} className="flex flex-col gap-1">
                <h3 className="text-2xl">{guest.name}</h3>
                <p>{guest.title}</p>
              </Card>
            ))}
          </ul>
        ) : (
          <p>Guest details are coming soon.</p>
        )}
      </section>

      <div className="flex flex-wrap justify-center gap-4">
        <Button href="/events">See events</Button>
        <Button href="/archive" variant="secondary">
          Open the archive
        </Button>
      </div>
    </div>
  );
}
