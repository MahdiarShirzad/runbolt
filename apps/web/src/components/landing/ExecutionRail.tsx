"use client";

import { useEffect, useState } from "react";
import { railSections } from "@/content/landing";

/**
 * Page-margin execution rail. The volt line fills with the document scroll
 * (CSS scroll timeline), while section markers light up from one
 * IntersectionObserver. It is decoration with real navigation semantics:
 * links stay focusable and every target is a real section.
 */
export function ExecutionRail() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const targets = railSections
      .map((section) => ({ ...section, el: document.getElementById(section.id) }))
      .filter((section): section is typeof section & { el: HTMLElement } => section.el != null);

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
            return;
          }
        }
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 },
    );

    targets.forEach((target) => observer.observe(target.el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Page sections"
      className="execution-rail pointer-events-none fixed bottom-24 top-28 z-30 hidden min-[1360px]:block"
    >
      <div className="relative h-full w-8">
        <span aria-hidden className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-line/50" />
        <span
          aria-hidden
          className="rail-fill absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-volt/70"
        />

        <ul className="relative flex h-full flex-col justify-between">
          {railSections.map((section, index) => {
            const isActive = active === section.id;
            return (
              <li key={section.id} className="pointer-events-auto">
                <a
                  href={`#${section.id}`}
                  aria-label={section.label}
                  className="group relative flex h-8 w-8 items-center justify-center rounded focus-visible:outline-2"
                >
                  <span
                    aria-hidden
                    className={`rail-node block h-[7px] w-[7px] border ${
                      isActive
                        ? "border-volt bg-volt shadow-[0_0_0_4px_rgba(199,240,78,0.12)]"
                        : "border-line-strong bg-ink group-hover:border-volt/70"
                    }`}
                  />
                  <span className="sr-only">{section.label}</span>
                  <span className="pointer-events-none absolute left-9 whitespace-nowrap rounded border border-line bg-surface px-2 py-1 font-mono text-[9px] text-muted opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                    {section.label}
                    <span className="ml-1.5 text-line-strong">{String(index + 1).padStart(2, "0")}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
