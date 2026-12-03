"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Layout controller for the node library.
 *
 * On wide, fine-pointer, motion-friendly screens the section becomes a scroll
 * runway: the header + row stick below the site header and the track translates
 * left exactly with document scroll. On smaller/coarse/reduced-motion screens
 * (and without JS) it stays a native horizontally swipeable row.
 *
 * The card markup and copy are server-rendered children; this island only
 * measures the track and, where scroll-driven CSS animation is unavailable,
 * maps scroll position to `--p`.
 */
export function NodeRail({
  header,
  hint,
  count,
  children,
}: {
  header: ReactNode;
  hint: string;
  count: number;
  children: ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const clip = clipRef.current;
    const track = trackRef.current;
    if (!section || !clip || !track) return;

    const siteHeader = document.querySelector("header");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const wide = window.matchMedia("(min-width: 1024px)");
    const supportsScrollTimeline =
      typeof CSS !== "undefined" && CSS.supports("(animation-timeline: scroll())");

    let frame = 0;

    const updateProgress = () => {
      const start = Number.parseFloat(section.style.getPropertyValue("--rail-start")) || 0;
      const end = Number.parseFloat(section.style.getPropertyValue("--rail-end")) || 0;
      const progress =
        end > start ? Math.min(1, Math.max(0, (window.scrollY - start) / (end - start))) : 0;
      section.style.setProperty("--p", String(progress));
    };

    const measure = () => {
      const headerHeight = siteHeader?.getBoundingClientRect().height ?? 64;
      const shift = Math.max(0, track.scrollWidth - clip.clientWidth);
      const top = section.getBoundingClientRect().top + window.scrollY;
      const start = top - headerHeight;
      const end = start + shift;

      section.style.setProperty("--header-h", `${headerHeight}px`);
      section.style.setProperty("--shift", `${shift}px`);
      section.style.setProperty("--rail-start", `${start}px`);
      section.style.setProperty("--rail-end", `${end}px`);

      // Inline ranges keep the CSS scroll-driven animation exact even when the
      // section's position changes after fonts/images settle.
      if (supportsScrollTimeline) {
        track.style.setProperty("animation-range", `${start}px ${end}px`);
        progressRef.current?.style.setProperty("animation-range", `${start}px ${end}px`);
      }

      const eligible = wide.matches && fine.matches && !reduced.matches && shift > 0;
      setPinned(eligible);

      if (!supportsScrollTimeline) updateProgress();
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(clip);
    if (siteHeader) observer.observe(siteHeader);

    window.addEventListener("resize", measure);
    const media = [reduced, fine, wide];
    media.forEach((query) => query.addEventListener("change", measure));
    void document.fonts?.ready.then(measure);

    let onScroll: (() => void) | undefined;
    if (!supportsScrollTimeline) {
      onScroll = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(updateProgress);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      updateProgress();
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      media.forEach((query) => query.removeEventListener("change", measure));
      if (onScroll) window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="nodes"
      ref={sectionRef}
      data-pinned={pinned ? "true" : undefined}
      className="node-section relative border-t border-line/60"
      aria-labelledby="nodes-heading"
    >
      <div className="node-pin">
        <div className="node-stage mx-auto w-full max-w-6xl px-5 sm:px-8">
          {header}

          <div
            ref={clipRef}
            role="region"
            aria-label="Node library"
            tabIndex={pinned ? -1 : 0}
            className="node-clip mt-8 lg:mt-10"
          >
            <ul ref={trackRef} className="node-track">
              {children}
            </ul>
          </div>

          <div aria-hidden className="node-progress mt-4 items-center gap-3">
            <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
              {hint}
            </span>
            <span className="relative h-px flex-1 bg-line">
              <span
                ref={progressRef}
                className="node-progress-fill absolute inset-0 block bg-volt"
              />
            </span>
            <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-strong">
              01 / {String(count).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
