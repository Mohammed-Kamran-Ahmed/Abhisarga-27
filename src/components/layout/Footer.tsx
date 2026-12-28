import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="surface-theatre mt-16">
      <div className="film-holes" aria-hidden="true" />
      <div className="container-page flex flex-col gap-10 py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="flex flex-col gap-2">
            <p className="font-heading text-3xl text-cream">
              {siteConfig.name}
            </p>
            <p className="font-ticket text-sm text-gold">
              {siteConfig.dates} · {siteConfig.venue}
            </p>
            <p className="measure text-sm text-cream/80">
              Retro and Indian Cinema — the techno-cultural fest of IIIT Sri
              City, Andhra Pradesh.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-3">
            <p className="font-heading text-xl text-cream">Explore</p>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3">
              {siteConfig.footerLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-sans text-sm text-cream/90 no-underline hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-gold/25 pt-6 text-sm text-cream/75 sm:flex-row sm:items-center">
          <p>
            Sponsorship inquiries:{" "}
            <a
              href={`mailto:${siteConfig.sponsorEmail}`}
              className="text-gold underline-offset-4"
            >
              {siteConfig.sponsorEmail}
            </a>
          </p>
          <p className="font-ticket text-xs">
            © 2027 {siteConfig.name} · {siteConfig.venue}
          </p>
        </div>
      </div>
    </footer>
  );
}
