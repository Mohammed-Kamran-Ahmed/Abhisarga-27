"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cx } from "@/lib/cx";

/*
  NavLink: a link that marks itself as the current page.
  Links like "/#about" point at a section of the home page. On the home page
  they scroll to the section directly (using the page's own smooth-scroll
  setting, which already respects reduced motion); from other pages they
  navigate to the home page and then to the section.
  Client component only because it reads the current path.
*/

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
};

export function NavLink({ href, children, className, onClick }: Props) {
  const pathname = usePathname();
  const isSection = href.startsWith("/#");
  const active = isSection
    ? false
    : href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    onClick?.();
    if (isSection && pathname === "/") {
      const target = document.getElementById(href.slice(2));
      if (target) {
        event.preventDefault();
        target.scrollIntoView();
        window.history.pushState(null, "", href);
      }
    }
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      aria-current={active ? "page" : undefined}
      className={cx(
        "no-underline hover:underline",
        active && "underline decoration-gold decoration-2 underline-offset-8",
        className,
      )}
    >
      {children}
    </Link>
  );
}
