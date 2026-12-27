import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "./MobileMenu";

/*
  Navbar. Owner: D2 (foundation).
  Desktop: full bar with wordmark, links, and Sponsor CTA.
  Tablet & Mobile (< 1024px): Menu button opening MobileMenu.
*/

export function Navbar() {
  return (
    <header className="site-header sticky top-0 z-30 border-b-2 border-maroon/25 bg-paper/95 backdrop-blur-xs">
      <div className="container-page flex min-h-16 items-center justify-between gap-4 py-2">
        <Link
          href="/"
          className="font-heading text-2xl tracking-tight text-maroon no-underline"
        >
          {siteConfig.name}
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 lg:flex"
        >
          {siteConfig.navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-sans text-base font-medium text-ink no-underline transition-colors hover:text-maroon"
            >
              {item.label}
            </Link>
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
