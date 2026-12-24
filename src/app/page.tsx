import { Scene1Lights } from "@/components/story/Scene1Lights";
import { Scene2Flashback } from "@/components/story/Scene2Flashback";
import { Scene3NowShowing } from "@/components/story/Scene3NowShowing";

/*
  Home page: the cinema story as ordinary server-rendered sections.
  Scenes 4 to 6, the FAQs and the scroll animations are added next.
*/

export default function HomePage() {
  return (
    <>
      <Scene1Lights />
      <Scene2Flashback />
      <Scene3NowShowing />
    </>
  );
}
