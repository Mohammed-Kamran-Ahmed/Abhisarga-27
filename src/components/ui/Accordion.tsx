import { cx } from "@/lib/cx";

/*
  Accordion: expandable questions using the native <details> element.
  Keyboard and screen-reader support are built in, and it works without
  JavaScript. Server component.
*/

export type AccordionItem = { id: string; question: string; answer: string };

export function Accordion({
  items,
  className,
}: {
  items: AccordionItem[];
  className?: string;
}) {
  return (
    <div
      className={cx(
        "divide-y divide-brown/30 border-y border-brown/30",
        className,
      )}
    >
      {items.map((item) => (
        <details key={item.id} className="group">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 font-heading text-xl text-maroon [&::-webkit-details-marker]:hidden">
            {item.question}
            <span
              aria-hidden="true"
              className="text-2xl transition-transform duration-[180ms] group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="measure pb-4">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
