"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { StoryStage, StoryStep } from "@/content/landing";
import { SectionHeader } from "../ui/kit";

type StoryContent = {
  eyebrow: string;
  title: string;
  lede: string;
  steps: StoryStep[];
  progressLabel: string;
};

export function ScrollStory({
  content,
  visuals,
}: {
  content: StoryContent;
  visuals: Record<StoryStage, ReactNode>;
}) {
  const [active, setActive] = useState(0);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = stepsRef.current;
    if (!list) return;
    const steps = Array.from(list.querySelectorAll<HTMLElement>("[data-story-step]"));
    if (steps.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number(entry.target.getAttribute("data-story-step"));
          if (!Number.isNaN(index)) setActive(index);
        }
      },
      { rootMargin: "-44% 0px -44% 0px", threshold: 0 },
    );

    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  const activeStep = content.steps[active] ?? content.steps[0];
  const progress = (active + 1) / content.steps.length;

  return (
    <section
      id="story"
      className="relative border-t border-line/60 py-20 sm:py-24 lg:py-28"
      aria-labelledby="story-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          id="story-heading"
          eyebrow={content.eyebrow}
          title={content.title}
          lede={content.lede}
          size="display"
          className="max-w-2xl"
        />

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <div className="story-pin">
              <div key={activeStep.id} className="story-stage">
                {visuals[activeStep.id]}
              </div>
              <p className="mt-3 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                <span>{content.progressLabel}</span>
                <span className="text-muted-strong">
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(content.steps.length).padStart(2, "0")}
                </span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div className="mb-3 flex items-end justify-between border-b border-line/60 pb-3 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
              <span>{content.progressLabel}</span>
              <span className="text-muted-strong">{Math.round(progress * 100)}%</span>
            </div>

            <div ref={stepsRef} className="relative">
              <div aria-hidden className="absolute left-0 top-0 hidden h-full w-px bg-line/70 lg:block" />
              <div
                aria-hidden
                className="story-progress-fill absolute left-0 top-0 hidden h-full w-px bg-volt lg:block"
                style={{ transform: `scaleY(${progress})` }}
              />

              {content.steps.map((step, index) => (
                <StoryStepBlock
                  key={step.id}
                  step={step}
                  index={index}
                  active={index === active}
                  visual={visuals[step.id]}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <noscript>
        <style>{`.story-pin{display:none!important}.story-inline{display:block!important}`}</style>
      </noscript>
    </section>
  );
}

function StoryStepBlock({
  step,
  index,
  active,
  visual,
}: {
  step: StoryStep;
  index: number;
  active: boolean;
  visual: ReactNode;
}) {
  return (
    <article
      data-story-step={index}
      className="relative border-t border-line/60 py-10 first:border-t-0 lg:flex lg:min-h-[58vh] lg:flex-col lg:justify-center lg:py-12 lg:pl-6"
    >
      <div className="flex items-center gap-3">
        <span
          className={`font-mono text-[10px] tracking-[0.16em] ${
            active ? "text-volt" : "text-muted"
          }`}
        >
          {step.index}
        </span>
        <span aria-hidden className="h-px flex-1 bg-line/70 lg:hidden" />
        <span
          className={`hidden h-1.5 w-1.5 rounded-full lg:block ${
            active ? "bg-volt shadow-[0_0_0_4px_rgba(199,240,78,0.1)]" : "bg-line-strong"
          }`}
          aria-hidden
        />
      </div>

      <p
        className={`mt-3 font-mono text-[10px] uppercase tracking-[0.18em] ${
          active ? "text-muted-strong" : "text-muted"
        }`}
      >
        {step.label}
      </p>
      <h3 className="display-3 balance mt-2">{step.title}</h3>
      <p className="pretty mt-3 max-w-md text-[14.5px] leading-[1.7] text-muted">{step.body}</p>

      <ul className="mt-5 space-y-2">
        {step.points.map((point) => (
          <li key={point} className="flex items-start gap-2.5 text-[13px] text-fg">
            <span
              aria-hidden
              className={`mt-[7px] h-1 w-1 shrink-0 rounded-full ${active ? "bg-volt" : "bg-line-strong"}`}
            />
            {point}
          </li>
        ))}
      </ul>

      <div className="story-inline mt-7">{visual}</div>
    </article>
  );
}
