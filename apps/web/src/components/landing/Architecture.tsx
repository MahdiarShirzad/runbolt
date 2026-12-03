import { Fragment } from "react";
import { architecture } from "@/content/landing";
import { SectionHeader } from "../ui/kit";
import { NODE_ICONS, NODE_TONE } from "./WorkflowNode";

function Connector({ vertical = false }: { vertical?: boolean }) {
  return (
    <div
      aria-hidden
      className={`flex shrink-0 items-center justify-center ${
        vertical ? "h-7 w-full" : "w-8 self-center"
      }`}
    >
      {vertical ? (
        <svg width="2" height="28" viewBox="0 0 2 28" className="overflow-visible">
          <path d="M1 0V28" pathLength={1} className="edge-draw" stroke="#35435C" strokeWidth="1" fill="none" />
        </svg>
      ) : (
        <svg width="32" height="8" viewBox="0 0 32 8" className="overflow-visible">
          <path d="M0 4H32" pathLength={1} className="edge-draw" stroke="#35435C" strokeWidth="1" fill="none" />
          <path d="m27 1 4 3-4 3" stroke="#8C97AB" strokeWidth="1" fill="none" />
        </svg>
      )}
    </div>
  );
}

export function Architecture() {
  return (
    <section
      id="architecture"
      className="relative border-t border-line/60 py-20 sm:py-24 lg:py-28"
      aria-labelledby="architecture-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeader
              id="architecture-heading"
              eyebrow={architecture.eyebrow}
              title={architecture.title}
              lede={architecture.lede}
              size="display"
              className="max-w-2xl"
            />
          </div>

          <aside className="lg:col-span-5" aria-labelledby="retry-heading">
            <div className="surface-veil rounded-lg border border-line/60 p-4 sm:p-5">
              <div className="flex items-baseline justify-between gap-3">
                <p id="retry-heading" className="font-display text-[14px] font-semibold text-fg">
                  {architecture.retry.title}
                </p>
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                  {architecture.retry.subtitle}
                </p>
              </div>

              <ol className="mt-4 space-y-1.5">
                {architecture.retry.rows.map((row, index) => {
                  const alert = row.state === "alert";
                  return (
                    <li key={row.attempt} className="flex items-center gap-2 font-mono text-[10px]">
                      <span className={`w-[74px] shrink-0 ${alert ? "text-warn" : "text-muted"}`}>
                        {row.attempt}
                      </span>
                      <span className="relative h-1 flex-1 overflow-hidden rounded-full bg-ink">
                        <span
                          className={`micro-grow absolute inset-y-0 left-0 rounded-full ${
                            alert ? "bg-warn/60" : "bg-volt/60"
                          }`}
                          style={{
                            width: `${18 + index * 19}%`,
                            animationDelay: `${index * 120}ms`,
                          }}
                        />
                      </span>
                      <span className={`tnum w-[58px] shrink-0 text-right ${alert ? "text-warn" : "text-muted-strong"}`}>
                        {row.delay}
                      </span>
                    </li>
                  );
                })}
              </ol>

              <p className="pretty mt-4 border-t border-line/50 pt-3 text-[11px] leading-relaxed text-muted">
                {architecture.retry.note}
              </p>
            </div>
          </aside>
        </div>

        <div className="mt-10 lg:mt-12">
          <div className="surface-veil rounded-xl border border-line/60 p-4 sm:p-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-line/50 pb-3 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
              <span>Execution path</span>
              <span className="ml-auto flex items-center gap-1.5 text-muted-strong">
                <span className="h-1.5 w-1.5 rounded-full bg-volt" aria-hidden />
                durable handoff
              </span>
            </div>

            <div className="mt-5 flex flex-col lg:flex-row lg:items-stretch">
              {architecture.stages.map((stage, index) => {
                const Icon = NODE_ICONS[stage.icon];
                const tone = NODE_TONE[stage.tone];
                return (
                  <Fragment key={stage.id}>
                    <article className="relative min-w-0 flex-1 rounded-lg border border-line/60 bg-ink/50 p-4">
                      <span aria-hidden className={`absolute inset-x-4 top-0 h-px ${tone.bar} opacity-50`} />
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[9px] tracking-[0.16em] text-muted">
                          {stage.index}
                        </span>
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-md border ${tone.chip}`}
                          aria-hidden
                        >
                          <Icon width={14} height={14} />
                        </span>
                      </div>
                      <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                        {stage.label}
                      </p>
                      <h3 className="mt-1.5 font-display text-[16px] font-semibold tracking-[-0.02em] text-fg">
                        {stage.title}
                      </h3>
                      <p className="pretty mt-2 text-[12px] leading-relaxed text-muted">{stage.body}</p>
                    </article>
                    {index < architecture.stages.length - 1 && (
                      <>
                        <div className="lg:hidden">
                          <Connector vertical />
                        </div>
                        <div className="hidden lg:block">
                          <Connector />
                        </div>
                      </>
                    )}
                  </Fragment>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line/50 pt-3 font-mono text-[9px] text-muted">
              <span className="text-muted-strong">at-least-once delivery</span>
              <span aria-hidden className="text-line-strong">/</span>
              <span>idempotent triggers</span>
              <span aria-hidden className="text-line-strong">/</span>
              <span>step state persisted before execution</span>
              <span className="ml-auto hidden text-muted-strong sm:inline">no black box</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
