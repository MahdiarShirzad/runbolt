"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * A card with a cursor-following radial highlight. Pointer math is rolled
 * into a single rAF per move and written straight to CSS variables, so the
 * card never re-renders. Coarse pointers and reduced-motion users get the
 * static card.
 */
export function SpotlightCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function onPointerMove(event: React.PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--spot-x", `${x}px`);
      el.style.setProperty("--spot-y", `${y}px`);
    });
  }

  return (
    <article
      ref={ref as React.RefObject<HTMLElement | null>}
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        cancelAnimationFrame(frame.current);
        ref.current?.style.removeProperty("--spot-x");
        ref.current?.style.removeProperty("--spot-y");
      }}
      className={`spotlight-card ${className}`}
    >
      {children}
    </article>
  );
}
