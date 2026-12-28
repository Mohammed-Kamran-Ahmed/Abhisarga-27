import { notFound } from "next/navigation";
import StoryFilm from "@/components/story/film/StoryFilm";
import { storySectionClass } from "@/components/story/film/constants";
import { FinaleSponsor } from "@/components/story/film/ScenesSixOverlay";
import { TicketCard } from "@/components/ui/TicketCard";

const scenes = [
  ["The first frame", "A festival begins where the projector catches light."],
  ["Across the bridge", "Stories bring a city and its people together."],
  ["A strip of memories", "Every frame keeps a little of the journey."],
  ["The reel turns", "The next scene opens with a new point of view."],
  ["Between the scenes", "The quiet moments make room for what comes next."],
  ["Meet us at the marquee", "Abhisarga 2027 is ready for its close-up."],
];

export default function StoryLabPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <>
    <h1 className="sr-only">Abhisarga 2027 story film</h1>
    <div id="story" className="story-lab">
      {scenes.map(([title, copy], index) => <section key={title} data-scene={index + 1} className={`${storySectionClass} story-lab-scene`}>
        <div className="story-lab-copy container-page">
          <p className="font-ticket text-cream">Scene {index + 1} · Abhisarga 2027</p>
          <h2 className="surface-maroon rounded-sm border-4 border-crimson p-6 text-center text-cream">{title}</h2>
          <p className="story-lab-description">{copy}</p>
          {(index === 2 || index === 4) && <div className="story-lab-cards">
            {["Shared moments", "The main event", "One more story"].map((card) => <TicketCard key={card} title={card} category="STORY FILM" summary="A little more to discover at Abhisarga." href="/sponsors" />)}
          </div>}
          {index === 5 && <FinaleSponsor />}
        </div>
      </section>)}
      <StoryFilm />
    </div>
    <section id="after-story" className="container-page py-24"><h2>Beyond the story</h2><p>Continue exploring Abhisarga 2027.</p></section>
  </>;
}
