import type { StoryStage } from "@/content/landing";
import { StatusBadge, type RunStatus } from "../ui/status-badge";
import { NODE_TONE, WorkflowNode } from "./WorkflowNode";

type StoryNode = {
  id: string;
  label: string;
  detail: string;
  tone: "webhook" | "condition" | "http" | "database" | "worker";
  icon: "webhook" | "filter" | "globe" | "database" | "worker";
};

const NODES: StoryNode[] = [
  { id: "hook", label: "Webhook", detail: "/hooks/orders", tone: "webhook", icon: "webhook" },
  { id: "check", label: "Condition", detail: "premium === true", tone: "condition", icon: "filter" },
  { id: "charge", label: "HTTP request", detail: "POST /charges", tone: "http", icon: "globe" },
  { id: "persist", label: "Database", detail: "orders · insert", tone: "database", icon: "database" },
  { id: "fulfil", label: "Worker", detail: "fulfillment.job", tone: "worker", icon: "worker" },
];

const RUN_STATUS: Record<StoryStage, (RunStatus | undefined)[]> = {
  build: [undefined, undefined, undefined, undefined, undefined],
  run: ["success", "success", "running", "queued", "queued"],
  observe: ["success", "success", "success", "success", "success"],
};

const BUILD_CHIPS = [
  { label: "Webhook", tone: "webhook" },
  { label: "HTTP", tone: "http" },
  { label: "Condition", tone: "condition" },
  { label: "Database", tone: "database" },
  { label: "Worker", tone: "worker" },
] as const;

const RUN_LOG = [
  { level: "INFO", cls: "text-highlight", text: "webhook.received (18ms)" },
  { level: "INFO", cls: "text-highlight", text: "condition.eval → true" },
  { level: "RUN", cls: "text-volt", text: "http.request stripe/charges" },
  { level: "OK", cls: "text-ok", text: "db.insert orders (94ms)" },
  { level: "INFO", cls: "text-muted", text: "worker.enqueue #48213" },
];

const TRACE = [
  { label: "webhook", width: 8, ms: "18ms", tone: "webhook" },
  { label: "condition", width: 6, ms: "12ms", tone: "condition" },
  { label: "http.request", width: 42, ms: "171ms", tone: "http" },
  { label: "db.insert", width: 22, ms: "94ms", tone: "database" },
  { label: "worker.done", width: 34, ms: "100ms", tone: "worker" },
] as const;

/**
 * The three states of the story visual, rendered on the server. The sticky
 * island only chooses which pre-rendered state is visible.
 */
export function StoryVisual({ stage }: { stage: StoryStage }) {
  const statuses = RUN_STATUS[stage];
  const selected = stage === "build" ? 1 : -1;

  return (
    <div className="surface-depth overflow-hidden rounded-xl border border-line/80">
      <div className="flex flex-wrap items-center gap-2 border-b border-line/80 px-3.5 py-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-volt" aria-hidden />
        <span className="min-w-0 truncate font-mono text-[10.5px] text-muted">
          <span className="text-fg">order-fulfillment</span> · v42
        </span>
        <span className="ml-auto">
          <StatusBadge
            status={stage === "build" ? "queued" : stage === "run" ? "running" : "success"}
            label={stage === "build" ? "draft" : stage === "run" ? "live" : "complete"}
          />
        </span>
      </div>

      <div className="relative p-3 sm:p-4">
        <div className="canvas-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />
        <div className="relative">
          <div className="mb-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
            <span>
              {stage === "build"
                ? "Graph · editing"
                : stage === "run"
                  ? "Graph · executing"
                  : "Graph · traced"}
            </span>
            <span className="text-muted-strong">5 nodes</span>
          </div>

          <ol
            className={`relative ml-[7px] space-y-1.5 border-l pl-4 ${
              stage === "build" ? "border-dashed border-line-strong" : "border-line/80"
            }`}
          >
            {stage !== "build" && (
              <span
                aria-hidden
                className="absolute -left-px bottom-2 top-2 w-px bg-gradient-to-b from-volt/60 via-volt/25 to-line/30"
              />
            )}
            {NODES.map((node, index) => (
              <li key={node.id} className="relative">
                <span
                  aria-hidden
                  className={`absolute -left-[21px] top-1/2 h-[7px] w-[7px] -translate-y-1/2 rounded-full border-2 border-ink ${
                    stage === "observe" || (stage === "run" && index < 2)
                      ? "bg-volt"
                      : "bg-line-strong"
                  }`}
                />
                <WorkflowNode
                  label={node.label}
                  detail={node.detail}
                  tone={node.tone}
                  icon={node.icon}
                  status={statuses[index]}
                  statusLabel={statuses[index] === "success" ? "ok" : undefined}
                  selected={selected === index}
                  ports={false}
                />
                {index === 1 && (
                  <p className="mt-1 flex items-center gap-2 pl-1 font-mono text-[9px] text-muted">
                    <span className="h-px w-4 bg-line" aria-hidden />
                    false → <span className="text-muted-strong">Transform · skipped</span>
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="border-t border-line/80 bg-code/70">
        <div className="flex items-center justify-between border-b border-line/60 px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
          <span>
            {stage === "build" ? "Node palette" : stage === "run" ? "Execution log" : "Trace • run #48213"}
          </span>
          <span className="text-muted-strong">
            {stage === "build" ? "validated" : stage === "run" ? "live" : "395ms"}
          </span>
        </div>

        <div key={stage} className="story-stage h-[138px] overflow-hidden p-3">
          {stage === "build" && (
            <div className="flex h-full flex-col justify-between">
              <div className="grid grid-cols-2 gap-1.5">
                {BUILD_CHIPS.map((chip) => (
                  <span
                    key={chip.label}
                    className={`flex items-center gap-1.5 rounded border border-line/60 bg-surface/50 px-2 py-1.5 font-mono text-[9.5px] text-muted-strong`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${NODE_TONE[chip.tone].dot}`} aria-hidden />
                    {chip.label}
                  </span>
                ))}
              </div>
              <p className="font-mono text-[9.5px] text-muted">
                5 nodes · 6 edges · <span className="text-ok">validated</span>
              </p>
            </div>
          )}

          {stage === "run" && (
            <div className="space-y-0.5 font-mono text-[9.5px] leading-[22px]">
              {RUN_LOG.map((line) => (
                <p key={line.text} className="flex gap-2 whitespace-nowrap">
                  <span className={`w-8 shrink-0 ${line.cls}`}>{line.level}</span>
                  <span className="truncate text-code-text">{line.text}</span>
                </p>
              ))}
            </div>
          )}

          {stage === "observe" && (
            <div className="space-y-2">
              {TRACE.map((span) => (
                <div key={span.label} className="flex items-center gap-2">
                  <span className="w-[74px] shrink-0 truncate font-mono text-[9px] text-muted">
                    {span.label}
                  </span>
                  <div className="relative h-1.5 flex-1 rounded-full bg-ink">
                    <span
                      className={`absolute inset-y-0 left-0 rounded-full ${NODE_TONE[span.tone].bar}`}
                      style={{ width: `${span.width}%` }}
                    />
                  </div>
                  <span className="w-9 shrink-0 text-right font-mono text-[9px] text-muted-strong">
                    {span.ms}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
