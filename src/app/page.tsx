import { HomeFaq } from "@/components/faq/HomeFaq";
import StoryFilm from "@/components/story/film/StoryFilm";
import { storySectionClass } from "@/components/story/film/constants";
import { FinaleSponsor } from "@/components/story/film/ScenesSixOverlay";
import { Scene1Lights } from "@/components/story/Scene1Lights";
import { Scene2Flashback } from "@/components/story/Scene2Flashback";
import { Scene3NowShowing } from "@/components/story/Scene3NowShowing";
import { Scene4Blockbuster } from "@/components/story/Scene4Blockbuster";
import { Scene5Credits } from "@/components/story/Scene5Credits";
import { Button } from "@/components/ui/Button";

/*
  Home page: the cinema story (six server-rendered scenes with the scroll film
  behind them, see docs/story-contract.md), then the five featured FAQs.
*/
const scene = `${storySectionClass} story-lab-scene`;

export default function HomePage() {
  return (
    <>
      <div id="story" className="story-lab">
        <section data-scene="1" className={scene} aria-label="Lights, camera">
          <Scene1Lights />
        </section>
        <section data-scene="2" className={scene} aria-label="Flashback to 2026">
          <Scene2Flashback />
        </section>
        <section data-scene="3" className={scene} aria-label="Now showing">
          <Scene3NowShowing />
        </section>
        <section data-scene="4" className={scene} aria-label="The blockbuster">
          <Scene4Blockbuster />
        </section>
        <section data-scene="5" className={scene} aria-label="Guests and sponsors">
          <Scene5Credits />
        </section>
        <section data-scene="6" className={scene} aria-label="Your name in lights">
          <FinaleSponsor />
        </section>
        <StoryFilm />
      </div>

      <section id="after-story" className="container-page flex flex-col items-center gap-6 py-24 text-center">
        <h2>Abhisarga 2027</h2>
        <p className="measure">11–13 March 2027 at IIIT Sri City.</p>
        <Button href="/sponsors/call">Sponsor Abhisarga</Button>
      </section>

      <HomeFaq />
    </>
  );
}
