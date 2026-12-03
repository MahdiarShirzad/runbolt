import { metrics } from "@/content/landing";
import { SectionHeader } from "../ui/kit";
import { NODE_ICONS } from "./WorkflowNode";
import { Counter } from "./Counter";

/**
 * Defaults, not vanity metrics. No logos, testimonials or compliance badges —
 * only capabilities the engine actually ships with.
 */
export function Metrics() {
  return (
    <section
      id="numbers"
      className="section-glow relative border-t border-line/60 py-20 sm:py-24 lg:py-28"
      aria-labelledby="numbers-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeader
              id="numbers-heading"
              eyebrow={metrics.eyebrow}
              title={metrics.title}
              lede={metrics.lede}
              size="display"
              className="max-w-md"
            />
          </div>

          <div className="lg:col-span-7">
            <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line/60 bg-line/60 sm:grid-cols-2">
              {metrics.stats.map((stat) => (
                <div key={stat.label} className="bg-ink p-5 sm:p-6">
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
                    {stat.label}
                  </dt>
                  <dd className="mt-3">
                    <span className="font-display text-[42px] font-semibold leading-none tracking-[-0.04em] text-fg sm:text-[52px]">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </span>
                    <p className="pretty mt-3 max-w-[26ch] text-[12.5px] leading-relaxed text-muted">
                      {stat.detail}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line/60 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {metrics.facts.map((fact) => {
              const Icon = NODE_ICONS[fact.icon];
              return (
                <li
                  key={fact.label}
                  className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted-strong"
                >
                  <Icon width={12} height={12} className="text-volt" />
                  {fact.label}
                </li>
              );
            })}
          </ul>

          <p className="flex items-center gap-2 font-mono text-[10px] text-muted">
            <span className="uppercase tracking-[0.14em]">retry backoff</span>
            <span className="flex items-center gap-1.5">
              {metrics.backoff.map((step, index) => (
                <span key={step} className="flex items-center gap-1.5">
                  {index > 0 && <span className="text-line-strong" aria-hidden>→</span>}
                  <span className="text-volt">{step}</span>
                </span>
              ))}
              <span className="text-muted">dead-letter</span>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
