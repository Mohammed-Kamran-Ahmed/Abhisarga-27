import StoryFilm from "@/components/story/film/StoryFilm";
import { storySectionClass } from "@/components/story/film/constants";
import { FinaleSponsor } from "@/components/story/film/ScenesSixOverlay";
import { Button } from "@/components/ui/Button";
import { MarqueeHeading } from "@/components/ui/MarqueeHeading";
import { StampStat } from "@/components/ui/StampStat";
import { TicketCard } from "@/components/ui/TicketCard";

/*
  Home page: "Abhisarga: The Feature Presentation".
  D2 placeholder copy so the scroll film can be tested on "/".
  D1 replaces the text inside each scene; keep the structure from
  docs/story-contract.md (#story, six [data-scene] sections, StoryFilm, #after-story).
*/

const scene = `${storySectionClass} story-lab-scene`;

export default function HomePage() {
  return (
    <>
      <div id="story" className="story-lab">
        {/* Scene 1: Lights, camera */}
        <section data-scene="1" className={scene}>
          <div className="story-lab-copy container-page flex flex-col items-center gap-6 text-center">
            <MarqueeHeading as="h1" glow>Abhisarga 2027</MarqueeHeading>
            <p className="font-ticket text-cream">11–13 March 2027 · IIIT Sri City</p>
            <p className="story-lab-description text-cream">The feature presentation is about to begin.</p>
          </div>
        </section>

        {/* Scene 2: Flashback '26 (SAMPLE figures, confirm before the demo) */}
        <section data-scene="2" className={scene}>
          <div className="story-lab-copy container-page flex flex-col gap-8">
            <MarqueeHeading>Flashback: Abhisarga ’26</MarqueeHeading>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <StampStat value="3500+" label="Registrations" />
              <StampStat value="3000+" label="Footfalls" />
              <StampStat value="70+" label="Institutes" />
              <StampStat value="₹8+ lakh" label="Prizes" />
            </div>
            <div className="flex justify-center"><Button href="/archive">Open the archive</Button></div>
          </div>
        </section>

        {/* Scene 3: Now showing (holds on a frame) */}
        <section data-scene="3" className={scene}>
          <div className="story-lab-copy container-page flex flex-col gap-8">
            <MarqueeHeading>Now showing</MarqueeHeading>
            <div className="story-lab-cards">
              <TicketCard title="Sample Tech Event" category="Tech" summary="Placeholder until the event list is final." href="/events" />
              <TicketCard title="Sample Non-Tech Event" category="Non-Tech" summary="Placeholder until the event list is final." href="/events" />
            </div>
            <div className="flex justify-center"><Button href="/events">See events</Button></div>
          </div>
        </section>

        {/* Scene 4: The blockbuster */}
        <section data-scene="4" className={scene}>
          <div className="story-lab-copy container-page flex flex-col items-center gap-6 text-center">
            <MarqueeHeading>The blockbuster</MarqueeHeading>
            <p className="story-lab-description text-cream">The hackathons: national participation and big prize pools.</p>
            <Button href="/hackathon" variant="gold">Hackathons</Button>
          </div>
        </section>

        {/* Scene 5: Guests and sponsors (holds on a frame) */}
        <section data-scene="5" className={scene}>
          <div className="story-lab-copy container-page flex flex-col items-center gap-6 text-center">
            <MarqueeHeading>Guests and sponsors</MarqueeHeading>
            <p className="story-lab-description text-cream">The people and partners who trusted the fest.</p>
            <Button href="/sponsors" variant="gold">All sponsors</Button>
          </div>
        </section>

        {/* Scene 6: Your name here */}
        <section data-scene="6" className={scene}>
          <FinaleSponsor />
        </section>

        <StoryFilm />
      </div>

      <section id="after-story" className="container-page flex flex-col items-center gap-6 py-24 text-center">
        <h2>Abhisarga 2027</h2>
        <p className="measure">11–13 March 2027 at IIIT Sri City.</p>
        <Button href="/sponsors/call">Sponsor Abhisarga</Button>
      </section>
    </>
  );
}
