import { Button } from "@/components/ui/Button";

/* ExploreMore: a short row of links, just above the home page FAQs. */

export function ExploreMore() {
  return (
    <section
      aria-labelledby="explore-more-title"
      className="container-page flex flex-col items-center gap-6 py-12 text-center"
    >
      <h2 id="explore-more-title" className="text-h2">
        Explore more
      </h2>
      <div className="flex flex-wrap justify-center gap-4">
        <Button href="/members">Members</Button>
        <Button href="/merch">Merch</Button>
        <Button href="/archive">Archive</Button>
      </div>
    </section>
  );
}
