import Link from "next/link";
import {
  contactEmail,
  footerExtraLinks,
  navLinks,
  sponsorCta,
} from "@/config/nav";

/*
  Footer: dark theatre surface with film-strip edge.
  TODO: add social links once the platform for each handle is confirmed.
*/

export function Footer() {
  const links = [...navLinks, ...footerExtraLinks];

  return (
    <footer className="surface-theatre mt-16">
      <div className="film-holes" aria-hidden="true" />

      <div className="container-page grid gap-10 py-12 md:grid-cols-3">
        <div className="flex flex-col gap-3">
          <p className="font-heading text-2xl text-cream">
            Abhisarga <span className="text-gold">2027</span>
          </p>
          <p>Retro and Indian Cinema.</p>
          <p className="font-ticket text-sm">11–13 March 2027</p>
          <p className="text-sm">
            Indian Institute of Information Technology Sri City, Andhra Pradesh.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-3">
          <p className="font-heading text-xl text-cream">Explore</p>
          <ul className="grid grid-cols-2 gap-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-3">
          <p className="font-heading text-xl text-cream">Sponsor the fest</p>
          <p>
            <Link href={sponsorCta.href}>See tiers and benefits</Link>
          </p>
          <p>
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </p>
        </div>
      </div>

      <div className="container-page border-t border-cream/20 py-6 text-sm">
        <p>© 2027 Abhisarga, IIIT Sri City.</p>
      </div>
    </footer>
  );
}
