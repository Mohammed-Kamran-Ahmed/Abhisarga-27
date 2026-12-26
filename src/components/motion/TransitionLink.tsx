"use client";

import Link from "next/link";
import { cx } from "@/lib/cx";

/*
  TransitionLink. Owner: D2 (foundation).
  Shared navigation link component; pairs with app/template.tsx's 250ms
  reduced-motion-safe projector-flicker transition on route changes.
*/

type Props = React.ComponentPropsWithoutRef<typeof Link>;

export function TransitionLink({ className, children, ...props }: Props) {
  return (
    <Link className={cx("transition-opacity", className)} {...props}>
      {children}
    </Link>
  );
}
