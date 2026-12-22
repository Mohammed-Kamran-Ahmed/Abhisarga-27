import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavLink } from "@/components/layout/NavLink";
import { navLinks, sponsorCta } from "@/config/nav";

/*
  Navbar: full bar from 1024px up, "Menu" button below that.
  The text logo is a stand-in until the ABHISARGA wordmark SVG arrives
  (its font licence needs checking before any web-font use).
*/

export function Navbar() {
  return (
    <header className="surface-maroon sticky top-0 z-nav border-b-4 border-crimson">
      <div className="container-page flex h-[var(--nav-height)] items-center justify-between gap-6">
        <Link
          href="/"
          className="font-heading text-2xl text-cream no-underline"
          aria-label="Abhisarga 2027, home"
        >
          Abhisarga <span className="text-gold">2027</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavLink href={link.href} className="text-cream">
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Button href={sponsorCta.href} variant="gold">
            {sponsorCta.label}
          </Button>
        </nav>

        <MobileMenu />
      </div>
    </header>
  );
}
