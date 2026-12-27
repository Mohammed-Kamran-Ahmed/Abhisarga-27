import { Button } from "@/components/ui/Button";

/*
  Scene 6, "Your name here": the closing marquee and the sponsor offer.
  Tier figures are from the brochure: partners from Rs 1 lakh, Title Rs 25 lakh.
*/

export function Scene6YourName() {
  return (
    <section
      id="scene-your-name"
      aria-labelledby="scene-your-name-title"
      className="surface-maroon"
    >
      <div className="marquee-bulbs" aria-hidden="true" />
      <div className="container-page flex flex-col items-center gap-6 py-24 text-center">
        <p className="font-ticket text-sm tracking-widest text-gold">
          THE FINAL SCENE
        </p>
        <h2 id="scene-your-name-title" className="text-h1">
          Title Sponsor: your brand
        </h2>
        <p className="measure text-body">
          Put your name in lights at Abhisarga 2027. Partnerships start at ₹1
          lakh, and the title sponsorship is ₹25 lakh.
        </p>
        <Button href="/sponsors/call" variant="gold">
          Sponsor Abhisarga
        </Button>
      </div>
      <div className="marquee-bulbs" aria-hidden="true" />
    </section>
  );
}
