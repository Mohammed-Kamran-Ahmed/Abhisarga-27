"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { NavLink } from "@/components/layout/NavLink";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const close = () => setOpen(false);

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

      <dialog
        ref={dialogRef}
        id="mobile-nav-dialog"
        aria-label="Site navigation"
        onClose={() => {
          setOpen(false);
          triggerRef.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
        className="surface-theatre fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none overscroll-contain p-6 text-cream"
      >
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between border-b border-gold/30 pb-4">
            <Link
              href="/"
              onClick={close}
              className="font-heading text-2xl text-cream no-underline"
            >
              {siteConfig.name}
            </Link>
            <button
              ref={closeRef}
              type="button"
              aria-label="Close navigation menu"
              onClick={close}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-gold px-3 py-2 font-sans text-sm font-medium text-gold"
            >
              Close
            </button>
          </div>

          <nav aria-label="Mobile" className="my-auto flex flex-col gap-4 py-8">
            {siteConfig.navLinks.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                onClick={close}
                className="font-heading text-3xl text-cream"
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              href="/faq"
              onClick={close}
              className="font-heading text-3xl text-cream"
            >
              FAQ
            </NavLink>
          </nav>

          <div className="flex flex-col gap-4 border-t border-gold/30 pt-6">
            <Button
              href="/sponsors/call"
              variant="gold"
              onClick={close}
              className="w-full"
            >
              Sponsor Abhisarga
            </Button>
            <p className="font-ticket text-center text-xs text-cream/80">
              {siteConfig.dates} · {siteConfig.venue}
            </p>
          </div>
        </div>
      </dialog>
    </div>
  );
}
