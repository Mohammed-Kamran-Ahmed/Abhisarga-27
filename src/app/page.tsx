import { HomeFaq } from "@/components/faq/HomeFaq";
import { Scene1Lights } from "@/components/story/Scene1Lights";
import { Scene2Flashback } from "@/components/story/Scene2Flashback";
import { Scene3NowShowing } from "@/components/story/Scene3NowShowing";
import { Scene4Blockbuster } from "@/components/story/Scene4Blockbuster";
import { Scene5Credits } from "@/components/story/Scene5Credits";
import { Scene6YourName } from "@/components/story/Scene6YourName";

/*
  Home page: the cinema story as ordinary server-rendered sections,
  then the five featured FAQs. Scroll animations are added later.
*/

export default function HomePage() {
  return (
    <>
      <Scene1Lights />
      <Scene2Flashback />
      <Scene3NowShowing />
      <Scene4Blockbuster />
      <Scene5Credits />
      <Scene6YourName />
      <HomeFaq />
    </>
  );
}
