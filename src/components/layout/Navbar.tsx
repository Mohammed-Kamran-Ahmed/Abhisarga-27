import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { NavLink } from "@/components/layout/NavLink";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  return (
    <header className="site-header sticky top-0 z-30 border-b-2 border-maroon/25 bg-paper/95 backdrop-blur-xs">
      <div className="container-page flex min-h-16 items-center justify-between gap-4 py-2">
        <Link
          href="/"
          aria-label="Abhisarga 2027, home"
          className="font-heading text-2xl tracking-tight text-maroon no-underline"
        >
          {siteConfig.name}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
          {siteConfig.navLinks.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              className="font-sans text-sm font-medium text-ink hover:text-maroon"
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            href="/sponsors/call"
            variant="primary"
            className="hidden lg:inline-flex"
          >
            Sponsor us
          </Button>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
