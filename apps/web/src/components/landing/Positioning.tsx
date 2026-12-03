import { positioning } from "@/content/landing";
import { SectionHeader } from "../ui/kit";
import { NODE_ICONS } from "./WorkflowNode";

/**
 * Positioning band — the product's place between a queue and a workflow
 * engine. A spectrum, not three feature cards: one axis, one highlighted
 * midpoint, three plain-language statements underneath.
 */
export function Positioning() {
  return (
    <section
      id="positioning"
      className="relative border-t border-line/60 py-20 sm:py-24 lg:py-28"
      aria-labelledby="positioning-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <SectionHeader
              id="positioning-heading"
              eyebrow={positioning.eyebrow}
              title={positioning.title}
              lede={positioning.lede}
              size="display"
              className="max-w-xl"
            />
          </div>

          <div className="lg:col-span-7 lg:pt-2">
            <div className="relative">
              <div
                aria-hidden
                className="absolute left-0 right-0 top-[42px] hidden h-px bg-gradient-to-r from-transparent via-line-strong to-transparent sm:block"
              />
              <div className="relative grid gap-3 sm:grid-cols-3 sm:gap-2">
                {positioning.spectrum.map((item) => {
                  const active = item.state === "active";
                  return (
                    <div
                      key={item.label}
                      className={`relative flex h-full flex-col rounded-lg border p-4 ${
                        active
                          ? "border-volt/35 bg-volt/[0.045] shadow-[0_18px_50px_-30px_rgba(199,240,78,0.55)]"
                          : "border-line/70 bg-surface/30"
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`mb-4 block h-1.5 w-1.5 rounded-full ${
                          active
                            ? "bg-volt shadow-[0_0_0_4px_rgba(199,240,78,0.12)]"
                            : "bg-line-strong"
                        }`}
                      />
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                        {item.kicker}
                      </p>
                      <p
                        className={`mt-1 font-display text-[17px] font-semibold tracking-[-0.02em] ${
                          active ? "text-fg" : "text-muted-strong"
                        }`}
                      >
                        {item.label}
                      </p>
                      <p className="pretty mt-2 text-[12.5px] leading-relaxed text-muted">
                        {item.body}
                      </p>
                      {active && (
                        <span
                          aria-hidden
                          className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-volt/70 to-transparent"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid gap-px overflow-hidden rounded-lg border border-line/70 bg-line/60 sm:grid-cols-3">
              {positioning.values.map((value) => {
                const Icon = NODE_ICONS[value.icon];
                return (
                  <div key={value.title} className="bg-ink p-4">
                    <span className="flex items-center gap-2 text-muted-strong">
                      <Icon width={14} height={14} className="text-volt" />
                      <span className="text-[12.5px] font-medium text-fg">{value.title}</span>
                    </span>
                    <p className="pretty mt-2 text-[12px] leading-relaxed text-muted">{value.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
