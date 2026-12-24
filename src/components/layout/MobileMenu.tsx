"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { NavLink } from "@/components/layout/NavLink";
import { navLinks, sponsorCta } from "@/config/nav";

/*
  MobileMenu: full-screen menu for screens below 1024px.
  Uses the native <dialog> element, so the browser provides the focus trap,
  the Escape key, and returns focus to the Menu button on close.
*/

export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className="min-h-11 rounded-sm border-2 border-cream px-4 font-sans text-cream"
      >
        Menu
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Site menu"
        className="surface-maroon fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none overscroll-contain p-0"
      >
        <div className="container-page flex h-full flex-col gap-8 overflow-y-auto py-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={close}
              className="min-h-11 rounded-sm border-2 border-cream px-4 font-sans text-cream"
            >
              Close
            </button>
          </div>

          <nav aria-label="Main menu">
            <ul className="flex flex-col gap-4 font-heading text-h2">
              <li>
                <NavLink href="/" onClick={close} className="text-cream">
                  Home
                </NavLink>
              </li>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <NavLink
                    href={link.href}
                    onClick={close}
                    className="text-cream"
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <Button href={sponsorCta.href} variant="gold" onClick={close}>
              {sponsorCta.label}
            </Button>
          </div>
        </div>
      </dialog>
    </div>
  );
}