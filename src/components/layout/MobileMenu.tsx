"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";

/*
  MobileMenu. Owner: D2 (foundation).
  Full-screen cinema overlay menu for tablet and mobile (< 1024px).
  Supports Escape key, backdrop/link close, and body scroll lock.
*/

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav-dialog"
        aria-label="Open navigation menu"
        onClick={() => setOpen(true)}
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border-2 border-maroon px-3 py-2 font-sans text-sm font-medium text-maroon"
      >
        Menu
      </button>

      {open ? (
        <div
          id="mobile-nav-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="surface-theatre fixed inset-0 z-50 flex flex-col justify-between p-6"
        >
          <div className="flex items-center justify-between border-b border-gold/30 pb-4">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="font-heading text-2xl text-cream no-underline"
            >
              {siteConfig.name}
            </Link>
            <button
              ref={closeRef}
              type="button"
              aria-label="Close navigation menu"
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-gold px-3 py-2 font-sans text-sm font-medium text-gold"
            >
              Close
            </button>
          </div>

          <nav aria-label="Mobile" className="my-auto flex flex-col gap-5 py-8">
            {siteConfig.navLinks.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "font-heading text-3xl text-gold no-underline"
                      : "font-heading text-3xl text-cream no-underline"
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex flex-col gap-4 border-t border-gold/30 pt-6">
            <Button
              href="/sponsors/call"
              variant="gold"
              onClick={() => setOpen(false)}
              className="w-full"
            >
              Sponsor Abhisarga
            </Button>
            <p className="font-ticket text-center text-xs text-cream/80">
              {siteConfig.dates} · {siteConfig.venue}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
