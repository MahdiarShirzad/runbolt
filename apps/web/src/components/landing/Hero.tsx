import type { CSSProperties } from "react";
import { hero } from "@/content/landing";
import { ButtonLink } from "../ui/kit";
import { CopyButton } from "../ui/copy-button";
import { ArrowRightIcon, BookIcon } from "./icons";
import { ExecutionDemo } from "./ExecutionDemo";
import { Magnetic } from "./Magnetic";

/**
 * Hero — server shell. The headline and CTAs paint immediately; only the
 * execution visual and the magnetic wrapper hydrate.
 */
export function Hero() {
  const [firstLine, secondLine] = hero.headline;
  const words = secondLine.split(" ");
  const lastWord = words.pop();

  return (
    <section className="hero-field relative isolate overflow-hidden" aria-labelledby="hero-heading">
      <div
        aria-hidden
        className="precision-grid pointer-events-none absolute inset-0 -z-10 opacity-60"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-volt/35 to-transparent"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 pb-14 pt-12 sm:px-8 sm:pb-18 sm:pt-16 lg:pb-20">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          <span className="flex items-center gap-2">
            <span className="relative flex h-[7px] w-[7px] items-center justify-center" aria-hidden>
              <span className="absolute inset-0 border border-volt/60" />
              <span className="h-[3px] w-[3px] bg-volt" />
            </span>
            <span className="text-muted-strong">{hero.eyebrow}</span>
          </span>
          <span className="hidden h-px w-8 bg-line sm:block" aria-hidden />
          <span className="hidden text-muted-strong sm:inline">{hero.rail}</span>
        </div>

        <h1 id="hero-heading" className="hero-display mt-6 max-w-5xl text-balance">
          <span className="hero-line">
            <span style={{ "--line-delay": "30ms" } as CSSProperties}>{firstLine}</span>
          </span>
          <span className="hero-line">
            <span style={{ "--line-delay": "130ms" } as CSSProperties}>
              {words.join(" ")}{" "}
              <span className="relative inline-block text-volt">
                {lastWord}
                <span
                  aria-hidden
                  className="signal-dot absolute -right-2.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-volt sm:-right-3"
                />
              </span>
            </span>
          </span>
        </h1>

        <div className="mt-9 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-6">
          <p className="pretty hero-fade max-w-xl text-[15.5px] leading-[1.7] text-muted sm:text-[17px] lg:col-span-6">
            {hero.subhead}
          </p>

          <div
            className="hero-fade lg:col-span-6 lg:justify-self-end"
            style={{ "--fade-delay": "420ms" } as CSSProperties}
          >
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <Magnetic>
                <ButtonLink href={hero.primary.href} className="h-12 px-6">
                  {hero.primary.label}
                  <ArrowRightIcon
                    width={15}
                    height={15}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </ButtonLink>
              </Magnetic>
              <ButtonLink href={hero.secondary.href} variant="quiet" className="h-12 text-[13.5px]">
                <BookIcon width={15} height={15} />
                {hero.secondary.label}
              </ButtonLink>
            </div>

            <div className="mt-5 flex w-full max-w-sm items-center gap-2 rounded-md border border-line/70 bg-code/60 px-3 py-2 font-mono text-[11px]">
              <span className="shrink-0 text-volt" aria-hidden>
                $
              </span>
              <code className="min-w-0 truncate text-code-text">{hero.install.command}</code>
              <CopyButton
                text={hero.install.command}
                label={`Copy: ${hero.install.command}`}
                className="ml-auto shrink-0"
              />
            </div>
          </div>
        </div>

        <div className="mt-11 sm:mt-14 xl:-mx-11">
          <ExecutionDemo demo={hero.demo} />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] text-muted">
          <span className="text-muted-strong">{hero.headlineNote}</span>
          <span className="h-px w-6 bg-line" aria-hidden />
          <span>{hero.install.note}</span>
        </div>
      </div>
    </section>
  );
}
