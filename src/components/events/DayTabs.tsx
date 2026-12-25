"use client";

import { useRef, useState } from "react";
import { cx } from "@/lib/cx";

/*
  DayTabs: below 768px shows one day at a time with tabs (arrow keys work);
  from 768px up the tabs are hidden and all days show side by side.
  The day content is rendered on the server and passed in as `content`.
*/

export type DayPanel = { id: string; label: string; content: React.ReactNode };

export function DayTabs({
  panels,
  idPrefix,
}: {
  panels: DayPanel[];
  idPrefix: string;
}) {
  const [active, setActive] = useState(panels[0]?.id);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  function onKeyDown(event: React.KeyboardEvent) {
    const index = panels.findIndex((panel) => panel.id === active);
    let next = index;

    if (event.key === "ArrowRight") next = (index + 1) % panels.length;
    else if (event.key === "ArrowLeft")
      next = (index - 1 + panels.length) % panels.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = panels.length - 1;
    else return;

    event.preventDefault();
    const id = panels[next].id;
    setActive(id);
    tabRefs.current[id]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Choose a day"
        onKeyDown={onKeyDown}
        className="mb-6 flex gap-3 md:hidden"
      >
        {panels.map((panel) => (
          <button
            key={panel.id}
            ref={(el) => {
              tabRefs.current[panel.id] = el;
            }}
            id={`${idPrefix}-tab-${panel.id}`}
            role="tab"
            type="button"
            aria-selected={active === panel.id}
            aria-controls={`${idPrefix}-panel-${panel.id}`}
            tabIndex={active === panel.id ? 0 : -1}
            onClick={() => setActive(panel.id)}
            className={cx(
              "min-h-11 rounded-sm border-2 border-maroon px-4 font-sans text-base font-semibold",
              active === panel.id
                ? "bg-maroon text-cream"
                : "bg-transparent text-maroon",
            )}
          >
            {panel.label}
          </button>
        ))}
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {panels.map((panel) => (
          <div
            key={panel.id}
            id={`${idPrefix}-panel-${panel.id}`}
            role="tabpanel"
            aria-labelledby={`${idPrefix}-tab-${panel.id}`}
            className={cx(active === panel.id ? "block" : "hidden", "md:block")}
          >
            {panel.content}
          </div>
        ))}
      </div>
    </div>
  );
}
