import { cta } from "@/content/landing";
import { ButtonAnchor, ButtonLink } from "../ui/kit";
import { ArrowRightIcon, CheckIcon } from "./icons";

type CTASectionProps = {
  headline?: string;
  sub?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  primaryHref?: string;
  secondaryHref?: string;
};

/**
 * Shared closing CTA. The landing uses the defaults from the content layer;
 * every other marketing route passes its own copy through the same API.
 */
export function CTASection({
  headline = cta.headline,
  sub = cta.sub,
  primaryLabel = cta.primary.label,
  secondaryLabel = cta.secondary.label,
  primaryHref = cta.primary.href,
  secondaryHref = cta.secondary.href,
}: CTASectionProps) {
  return (
    <section
      id="cta"
      className="relative border-t border-line/60 py-20 sm:py-24 lg:py-28"
      aria-labelledby="cta-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-line/70 bg-surface/40 px-6 py-14 sm:px-12 sm:py-16 lg:py-20">
          <div aria-hidden className="hero-field pointer-events-none absolute inset-0 opacity-80" />
          <div aria-hidden className="precision-grid pointer-events-none absolute inset-0 opacity-40" />
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-volt/45 to-transparent"
          />

          <div className="relative mx-auto max-w-2xl text-center">
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                <span className="relative flex h-6 w-6 items-center justify-center rounded-full border border-ok/40 bg-ok/10 text-ok">
                  <CheckIcon width={11} height={11} />
                  <span
                    aria-hidden
                    className="completion-ring pointer-events-none absolute inset-0 rounded-full border border-ok/35"
                  />
                </span>
                {cta.eyebrow}
              </span>
            </div>

            <h2
              id="cta-heading"
              className="balance mt-5 font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-semibold leading-[1.03] tracking-[-0.04em]"
            >
              {headline}
            </h2>
            <p className="pretty mx-auto mt-4 max-w-lg text-[15px] leading-[1.7] text-muted sm:text-[16px]">
              {sub}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href={primaryHref} className="h-12 px-6">
                {primaryLabel}
                <ArrowRightIcon
                  width={15}
                  height={15}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </ButtonLink>
              <ButtonAnchor href={secondaryHref} variant="secondary" className="h-12">
                {secondaryLabel}
              </ButtonAnchor>
            </div>

            <div className="mx-auto mt-9 flex max-w-md flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-md border border-line/60 bg-ink/60 px-3 py-2 font-mono text-[9.5px] text-muted">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ok" aria-hidden />
              <span className="text-muted-strong">{cta.completion.runId}</span>
              <span aria-hidden className="text-line-strong">/</span>
              <span className="text-ok">{cta.completion.status}</span>
              <span className="hidden text-muted-strong sm:inline">· {cta.completion.note}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
