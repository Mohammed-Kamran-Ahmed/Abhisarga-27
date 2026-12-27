import { Accordion } from "@/components/ui/Accordion";
import { MarqueeHeading } from "@/components/ui/MarqueeHeading";
import { getFaqs } from "@/lib/repo/faqs";

/*
  HomeFaq: the five featured questions at the bottom of the home page.
  Renders nothing if there are none, so the page never shows an empty block.
*/

export async function HomeFaq() {
  const faqs = await getFaqs({ featured: true });
  if (faqs.length === 0) return null;

  return (
    <section
      id="faq"
      aria-labelledby="home-faq-title"
      className="container-page flex flex-col gap-8 py-20"
    >
      <MarqueeHeading id="home-faq-title">Questions</MarqueeHeading>
      <Accordion
        items={faqs.map((faq) => ({
          id: faq.id,
          question: faq.question,
          answer: faq.answer,
        }))}
      />
    </section>
  );
}