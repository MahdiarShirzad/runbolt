import type { ComponentType } from "react";
import { bento, type BentoCard } from "@/content/landing";
import { SectionHeader } from "../ui/kit";
import { SpotlightCard } from "../ui/spotlight-card";
import { StatusBadge } from "../ui/status-badge";
import { NODE_ICONS, NODE_TONE, WorkflowNode } from "./WorkflowNode";

/* ------------------------------------------------------------------ */
/* Micro-visuals — static, meaningful, CSS-only motion                 */
/* ------------------------------------------------------------------ */

function BuilderVisual() {
  return (
    <div className="flex h-full min-h-[340px] flex-col overflow-hidden rounded-lg border border-line/60 bg-ink/60">
      <div className="flex items-center justify-between border-b border-line/50 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
        <span>Canvas · order-fulfillment</span>
        <span className="text-ok">validated</span>
      </div>

      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-[94px] shrink-0 border-r border-line/50 p-2 sm:block">
          <p className="px-1 pb-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">Nodes</p>
          {[
            ["Trigger", "bg-node-trigger"],
            ["Webhook", "bg-node-webhook"],
            ["HTTP", "bg-node-http"],
            ["Logic", "bg-node-condition"],
            ["Database", "bg-node-database"],
            ["Worker", "bg-node-worker"],
          ].map(([label, dot]) => (
            <span key={label} className="flex items-center gap-3 rounded px-1 py-1.5 font-mono text-[9px] text-muted">
              <span className={`h-1.5 w-1.5 rounded-full ${dot}`} aria-hidden />
              {label}
            </span>
          ))}
        </aside>

        <div className="canvas-grid relative min-w-0 flex-1 p-3">
          <ol className="relative ml-3 flex h-full flex-col justify-center gap-2 border-l border-dashed border-line-strong pl-4">
            <WorkflowNode label="Webhook" detail="POST /hooks/orders" tone="webhook" icon="webhook" status="success" statusLabel="ok" ports={false} compactStatus />
            <WorkflowNode label="Condition" detail="premium === true" tone="condition" icon="filter" status="success" statusLabel="ok" ports={false} compactStatus />
            <WorkflowNode label="HTTP request" detail="POST stripe.com/v1" tone="http" icon="globe" status="success" statusLabel="ok" ports={false} compactStatus />
            <WorkflowNode label="Database" detail="orders · upsert" tone="database" icon="database" status="running" ports={false} compactStatus />
          </ol>
        </div>
      </div>

      <div className="flex items-center gap-2 border-t border-line/50 px-3 py-2 font-mono text-[9px] text-muted">
        <span className="h-px w-5 bg-line" aria-hidden />
        false branch → <span className="text-muted-strong">Transform · skipped</span>
        <span className="ml-auto text-volt">edges typed</span>
      </div>
    </div>
  );
}

const MONITOR_ROWS = [
  { label: "webhook.received", ms: "18ms", status: "success" as const },
  { label: "http.request", ms: "171ms", status: "success" as const },
  { label: "db.insert", ms: "94ms", status: "success" as const },
  { label: "worker.fulfill", ms: "running", status: "running" as const },
];

function MonitorVisual() {
  return (
    <div className="space-y-2">
      {MONITOR_ROWS.map((row) => (
        <div
          key={row.label}
          className="flex items-center gap-2 rounded border border-line/50 bg-ink/50 px-2 py-1.5 font-mono text-[9.5px]"
        >
          <span className="min-w-0 flex-1 truncate text-muted-strong">{row.label}</span>
          <span className="text-muted">{row.ms}</span>
          <StatusBadge
            status={row.status}
            label={row.status === "success" ? "ok" : "live"}
            className="shrink-0"
          />
        </div>
      ))}
      <div className="flex items-center justify-between font-mono text-[9px] text-muted">
        <span>queue depth</span>
        <span className="text-fg">0</span>
      </div>
    </div>
  );
}

function ApiVisual() {
  return (
    <div className="rounded-lg border border-line/60 bg-code px-3 py-2.5 font-mono text-[10px] leading-[18px]">
      <p className="text-muted">
        <span className="text-accent">await</span> runbolt.workflows.
        <span className="text-highlight">trigger</span>(
      </p>
      <p className="pl-3 text-ok">&quot;order-fulfillment&quot;,</p>
      <p className="pl-3 text-muted">
        {"{ idempotencyKey: "}
        <span className="text-ok">&quot;ord_48213&quot;</span>
        {" }"}
      </p>
      <p className="text-muted">);</p>
      <p className="mt-1.5 text-comment">{"// → run_9f2ac1e7 · accepted"}</p>
    </div>
  );
}

const QUEUES = [
  { label: "fulfillment", width: "w-[78%]", tone: "bg-node-worker/70", count: "12" },
  { label: "billing", width: "w-[46%]", tone: "bg-node-database/70", count: "4" },
  { label: "notifications", width: "w-[62%]", tone: "bg-node-webhook/70", count: "7" },
];

function WorkersVisual() {
  return (
    <div className="space-y-2.5">
      {QUEUES.map((queue, index) => (
        <div key={queue.label} className="space-y-1">
          <div className="flex items-center justify-between font-mono text-[9px] text-muted">
            <span>{queue.label}</span>
            <span className="text-muted-strong">{queue.count} pending</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-ink">
            <span
              className={`micro-grow block h-full rounded-full ${queue.width} ${queue.tone}`}
              style={{ animationDelay: `${index * 260}ms` }}
            />
          </div>
        </div>
      ))}
      <p className="font-mono text-[9px] text-muted">
        workers <span className="text-fg">4 / 4</span> · backoff on failure
      </p>
    </div>
  );
}

const TRACE_SPANS = [
  { label: "webhook", width: 10, ms: "18ms", tone: "webhook" },
  { label: "condition", width: 8, ms: "12ms", tone: "condition" },
  { label: "http.request", width: 52, ms: "171ms", tone: "http" },
  { label: "db.insert", width: 26, ms: "94ms", tone: "database" },
  { label: "worker", width: 38, ms: "100ms", tone: "worker" },
] as const;

function TraceVisual() {
  return (
    <div className="space-y-2">
      {TRACE_SPANS.map((span, index) => (
        <div key={span.label} className="flex items-center gap-2">
          <span className="w-[62px] shrink-0 truncate font-mono text-[9px] text-muted">
            {span.label}
          </span>
          <div className="relative h-1.5 flex-1 rounded-full bg-ink">
            <span
              className={`micro-grow absolute inset-y-0 left-0 rounded-full ${NODE_TONE[span.tone].bar}`}
              style={{ width: `${span.width}%`, animationDelay: `${index * 180}ms` }}
            />
          </div>
          <span className="w-8 shrink-0 text-right font-mono text-[9px] text-muted-strong">
            {span.ms}
          </span>
        </div>
      ))}
      <p className="font-mono text-[9px] text-muted">
        trace <span className="text-fg">run_9f2ac1e7</span> · 5 spans
      </p>
    </div>
  );
}

function SecurityVisual() {
  const rows = [
    { label: "Credentials", detail: "AES-256 at rest", icon: "shield" as const },
    { label: "Access", detail: "RBAC · owner / editor / viewer", icon: "graph" as const },
    { label: "API keys", detail: "scoped per workflow", icon: "key" as const },
  ];
  return (
    <div className="space-y-1.5">
      {rows.map((row) => {
        const Icon = NODE_ICONS[row.icon];
        return (
          <div
            key={row.label}
            className="flex items-center gap-2.5 rounded border border-line/50 bg-ink/50 px-2.5 py-2"
          >
            <Icon width={13} height={13} className="shrink-0 text-volt" />
            <span className="text-[11px] font-medium text-fg">{row.label}</span>
            <span className="ml-auto truncate font-mono text-[9px] text-muted">{row.detail}</span>
          </div>
        );
      })}
    </div>
  );
}

const VISUALS: Record<BentoCard["visual"], ComponentType> = {
  builder: BuilderVisual,
  monitor: MonitorVisual,
  api: ApiVisual,
  workers: WorkersVisual,
  traces: TraceVisual,
  security: SecurityVisual,
};

/* ------------------------------------------------------------------ */

export function Bento() {
  return (
    <section
      id="features"
      className="relative border-t border-line/60 py-20 sm:py-24 lg:py-28"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          id="features-heading"
          eyebrow={bento.eyebrow}
          title={bento.title}
          lede={bento.lede}
          size="display"
          className="max-w-2xl"
        />

        <div className="mt-10 grid gap-3 md:grid-cols-2 md:gap-4 lg:mt-12 lg:grid-cols-12">
          {bento.cards.map((card) => {
            const Visual = VISUALS[card.visual];
            return (
              <SpotlightCard
                key={card.id}
                className={`card-lift surface-veil group relative flex h-full flex-col overflow-hidden rounded-xl border border-line/60 p-5 hover:border-line-strong sm:p-6 ${card.span}`}
              >
                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
                    <span className="h-1 w-1 rounded-full bg-volt/70" aria-hidden />
                    {card.eyebrow}
                  </div>

                  <h3 className={`balance mt-3 ${card.featured ? "display-3" : "font-display text-[19px] font-semibold leading-[1.15] tracking-[-0.02em]"}`}>
                    {card.title}
                  </h3>
                  <p className="pretty mt-2.5 max-w-md text-[13.5px] leading-[1.7] text-muted">
                    {card.body}
                  </p>

                  {card.points ? (
                    <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[9.5px] text-muted-strong">
                      {card.points.map((point) => (
                        <li key={point} className="flex items-center gap-1.5">
                          <span className="h-px w-3 bg-volt/50" aria-hidden />
                          {point}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <div className={`relative z-10 mt-5 flex flex-1 flex-col ${card.featured ? "justify-stretch" : "justify-end"}`}>
                    <Visual />
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
