"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cx } from "@/lib/cx";

/*
  NavLink: a link that marks itself as the current page.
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
  const active =
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      onClick={onClick}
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
