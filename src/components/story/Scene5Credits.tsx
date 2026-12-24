import { Button } from "@/components/ui/Button";
import { MarqueeHeading } from "@/components/ui/MarqueeHeading";
import { contactEmail } from "@/config/nav";
import { getGuests } from "@/lib/repo/guests";

/*
  Scene 5, "Guests and sponsors": end credits. Guests are real (brochure).
  There is no sponsor data yet, so the sponsor block uses the plan's
  "Credits still rolling" state. Never add mock-up logos here.
  The scrolling credits effect comes later; this is the plain HTML version.
*/

export async function Scene5Credits() {
  const guests = await getGuests(2026);

  return (
    <section
      id="scene-credits"
      aria-labelledby="scene-credits-title"
      className="surface-theatre"
    >
      <div className="container-page flex flex-col items-center gap-14 py-20 text-center">
        <MarqueeHeading id="scene-credits-title" className="w-full">
          Guests and sponsors
        </MarqueeHeading>

        <div className="flex flex-col items-center gap-6">
          <p className="font-ticket text-sm tracking-widest text-gold">
            GUEST TALKS, 2026
          </p>
          {guests.length > 0 ? (
            <ul className="flex flex-col gap-6">
              {guests.map((guest) => (
                <li key={guest.id}>
                  <p className="font-heading text-h2 text-cream">
                    {guest.name}
                  </p>
                  <p className="text-base">{guest.title}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p>Guest details are coming soon.</p>
          )}
        </div>

        <div className="flex flex-col items-center gap-4">
          <p className="font-ticket text-sm tracking-widest text-gold">
            PREVIOUS SPONSORS
          </p>
          <h3 className="text-h2">Credits still rolling</h3>
          <p className="measure">Our sponsor credits will appear here soon.</p>
          <Button href={`mailto:${contactEmail}`} variant="gold">
            Contact us
          </Button>
        </div>
      </div>
    </section>
  );
}
