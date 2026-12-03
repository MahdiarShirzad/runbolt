"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Small magnetic wrapper for the primary CTA. Fine pointers only; the child
 * remains a normal link, so keyboard and touch behaviour is unchanged.
 */
export function Magnetic({
  children,
  className = "",
  strength = 8,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const frame = useRef(0);
  const enabled = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    enabled.current = !reduced.matches && fine.matches;
    return () => cancelAnimationFrame(frame.current);
  }, []);

  function onPointerMove(event: React.PointerEvent<HTMLSpanElement>) {
    if (!enabled.current || event.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * strength * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * strength;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    });
  }

  function reset() {
    cancelAnimationFrame(frame.current);
    if (ref.current) ref.current.style.transform = "translate3d(0,0,0)";
  }

  return (
    <span
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      onBlur={reset}
      className={`magnetic inline-flex ${className}`}
      style={{ transition: "transform 360ms var(--ease-out)" }}
    >
      {children}
    </span>
  );
}
