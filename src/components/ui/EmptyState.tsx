import { cx } from "@/lib/cx";

/*
  EmptyState: one headline, one plain sentence, and an optional action.
  Use as="h1" when the page has no other h1 (for example a 404 page).
*/

type Props = {
  title: string;
  message: string;
  as?: "h1" | "h2";
  children?: React.ReactNode;
  className?: string;
};

export function EmptyState({
  title,
  message,
  as: Heading = "h2",
  children,
  className,
}: Props) {
  return (
    <div
      className={cx(
        "flex flex-col items-center gap-4 rounded-sm border-2 border-dashed border-brown/40 px-6 py-16 text-center",
        className,
      )}
    >
      <Heading className="text-h2">{title}</Heading>
      <p className="measure">{message}</p>
      {children}
    </div>
  );
}
