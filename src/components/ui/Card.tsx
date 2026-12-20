import { cx } from "@/lib/cx";

/*
  Card: plain content surface on aged paper.
  Use `as="li"` inside lists and `as="article"` for standalone items.
*/

type Props = {
  as?: "div" | "article" | "li" | "section";
  children: React.ReactNode;
  className?: string;
};

export function Card({ as: Tag = "div", children, className }: Props) {
  return (
    <Tag
      className={cx(
        "rounded-sm border border-brown/30 bg-paper-light p-6 text-ink",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
