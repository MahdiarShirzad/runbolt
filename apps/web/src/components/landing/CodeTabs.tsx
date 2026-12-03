"use client";

import { useRef, useState, type ReactNode } from "react";

const TAB_KEYS = ["ArrowLeft", "ArrowRight", "Home", "End"] as const;

/**
 * Small ARIA tab controller. The panels are rendered on the server and passed
 * in as children, so none of the code samples or highlighting ships as JS.
 * Only the selected panel animates; switching remounts its inner wrapper so
 * the line reveal replays.
 */
export function CodeTabs({
  tabs,
  panels,
}: {
  tabs: { id: string; label: string }[];
  panels: ReactNode[];
}) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function select(index: number) {
    if (!tabs[index]) return;
    setActive(index);
    buttons.current[index]?.focus();
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!TAB_KEYS.includes(event.key as (typeof TAB_KEYS)[number])) return;
    event.preventDefault();
    if (event.key === "ArrowLeft") select((index - 1 + tabs.length) % tabs.length);
    if (event.key === "ArrowRight") select((index + 1) % tabs.length);
    if (event.key === "Home") select(0);
    if (event.key === "End") select(tabs.length - 1);
  }

  return (
    <>
      <div
        role="tablist"
        aria-label="Code examples"
        className="grid grid-cols-3 gap-1 rounded-md border border-line/70 bg-surface/40 p-1"
      >
        {tabs.map((tab, index) => {
          const selected = active === index;
          return (
            <button
              key={tab.id}
              ref={(node) => {
                buttons.current[index] = node;
              }}
              id={`dx-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`dx-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={`min-w-0 rounded px-2 py-1.5 font-mono text-[11.5px] transition-colors duration-200 sm:px-3 ${
                selected ? "bg-active text-fg" : "text-muted hover:bg-hover hover:text-fg"
              }`}
            >
              <span className="block truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 min-w-0">
        {tabs.map((tab, index) => {
          const selected = active === index;
          return (
            <div
              key={tab.id}
              id={`dx-panel-${tab.id}`}
              role="tabpanel"
              aria-labelledby={`dx-tab-${tab.id}`}
              tabIndex={0}
              hidden={!selected}
              className="min-w-0"
            >
              <div
                key={selected ? "active" : "idle"}
                className={selected ? "code-panel min-w-0" : "min-w-0"}
                data-active={selected ? "true" : undefined}
              >
                {panels[index]}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
