import type { ComponentType, SVGProps } from "react";
import type { IconName, NodeTone } from "@/content/landing";
import { StatusBadge, type RunStatus } from "../ui/status-badge";
import {
  BoltIcon,
  ClockIcon,
  CodeIcon,
  DbIcon,
  EyeIcon,
  FilterIcon,
  GlobeIcon,
  KeyIcon,
  NodeGraphIcon,
  PulseIcon,
  QueueIcon,
  RetryIcon,
  ShieldIcon,
  ShuffleIcon,
  TerminalIcon,
  WebhookIcon,
  WorkerIcon,
} from "./icons";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

export const NODE_ICONS: Record<IconName, Icon> = {
  webhook: WebhookIcon,
  globe: GlobeIcon,
  filter: FilterIcon,
  shuffle: ShuffleIcon,
  database: DbIcon,
  worker: WorkerIcon,
  queue: QueueIcon,
  clock: ClockIcon,
  bolt: BoltIcon,
  code: CodeIcon,
  graph: NodeGraphIcon,
  eye: EyeIcon,
  pulse: PulseIcon,
  shield: ShieldIcon,
  key: KeyIcon,
  terminal: TerminalIcon,
  retry: RetryIcon,
};

export const STATUS_DOT: Record<RunStatus, string> = {
  success: "bg-ok",
  failed: "bg-bad",
  running: "bg-volt",
  retrying: "bg-warn",
  queued: "bg-state-queued",
  cancelled: "bg-state-cancelled",
  skipped: "bg-state-skipped",
  pending: "bg-state-idle",
};

/** Node colors come from the same tokens the builder uses. */
export const NODE_TONE: Record<
  NodeTone,
  { text: string; chip: string; border: string; bar: string; dot: string }
> = {
  trigger: {
    text: "text-node-trigger",
    chip: "border-node-trigger/40 bg-node-trigger/10 text-node-trigger",
    border: "border-node-trigger/30",
    bar: "bg-node-trigger",
    dot: "bg-node-trigger",
  },
  webhook: {
    text: "text-node-webhook",
    chip: "border-node-webhook/40 bg-node-webhook/10 text-node-webhook",
    border: "border-node-webhook/30",
    bar: "bg-node-webhook",
    dot: "bg-node-webhook",
  },
  http: {
    text: "text-node-http",
    chip: "border-node-http/40 bg-node-http/10 text-node-http",
    border: "border-node-http/30",
    bar: "bg-node-http",
    dot: "bg-node-http",
  },
  condition: {
    text: "text-node-condition",
    chip: "border-node-condition/40 bg-node-condition/10 text-node-condition",
    border: "border-node-condition/30",
    bar: "bg-node-condition",
    dot: "bg-node-condition",
  },
  transform: {
    text: "text-node-transform",
    chip: "border-node-transform/40 bg-node-transform/10 text-node-transform",
    border: "border-node-transform/30",
    bar: "bg-node-transform",
    dot: "bg-node-transform",
  },
  database: {
    text: "text-node-database",
    chip: "border-node-database/40 bg-node-database/10 text-node-database",
    border: "border-node-database/30",
    bar: "bg-node-database",
    dot: "bg-node-database",
  },
  queue: {
    text: "text-node-queue",
    chip: "border-node-queue/40 bg-node-queue/10 text-node-queue",
    border: "border-node-queue/30",
    bar: "bg-node-queue",
    dot: "bg-node-queue",
  },
  worker: {
    text: "text-node-worker",
    chip: "border-node-worker/40 bg-node-worker/10 text-node-worker",
    border: "border-node-worker/30",
    bar: "bg-node-worker",
    dot: "bg-node-worker",
  },
  delay: {
    text: "text-node-delay",
    chip: "border-node-delay/40 bg-node-delay/10 text-node-delay",
    border: "border-node-delay/30",
    bar: "bg-node-delay",
    dot: "bg-node-delay",
  },
};

/**
 * Presentational node card shared by the hero, story, library and diagrams.
 * It intentionally has no React Flow dependency so it can render on the
 * server and inside the marketing route's small client islands.
 */
export function WorkflowNode({
  label,
  detail,
  tone,
  icon,
  status,
  statusLabel,
  compactStatus = false,
  selected = false,
  dimmed = false,
  ports = true,
  className = "",
}: {
  label: string;
  detail: string;
  tone: NodeTone;
  icon: IconName;
  status?: RunStatus;
  statusLabel?: string;
  compactStatus?: boolean;
  selected?: boolean;
  dimmed?: boolean;
  ports?: boolean;
  className?: string;
}) {
  const Icon = NODE_ICONS[icon] ?? NodeGraphIcon;
  const style = NODE_TONE[tone];

  return (
    <div
      className={`relative flex min-w-0 items-center gap-2.5 rounded-lg border bg-surface/95 px-2.5 py-2.5 ${
        selected ? "border-volt/60" : style.border
      } ${dimmed ? "opacity-50" : ""} ${status === "running" ? "border-volt/50" : ""} ${className}`}
    >
      {ports && (
        <>
          <span
            aria-hidden
            className="absolute -left-[4px] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full border-2 border-ink bg-line-strong"
          />
          <span
            aria-hidden
            className="absolute -right-[4px] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full border-2 border-ink bg-line-strong"
          />
        </>
      )}

      <span
        aria-hidden
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border ${style.chip}`}
      >
        <Icon width={14} height={14} />
      </span>

      <span className="min-w-0 flex-1 leading-tight">
        <span className="block truncate text-[12px] font-medium text-fg">{label}</span>
        <span className="block truncate font-mono text-[10px] text-muted">{detail}</span>
      </span>

      {status && compactStatus ? (
        <span className="absolute right-2 top-2" title={statusLabel ?? status}>
          <span
            className={`block h-1.5 w-1.5 rounded-full ${STATUS_DOT[status]} ${
              status === "running" ? "blink" : ""
            }`}
            aria-hidden
          />
          <span className="sr-only">{statusLabel ?? status}</span>
        </span>
      ) : status ? (
        <StatusBadge status={status} label={statusLabel} className="ml-auto shrink-0" />
      ) : null}

      {status === "running" && (
        <span
          aria-hidden
          className="status-pulse pointer-events-none absolute inset-0 rounded-lg border border-volt/50"
        />
      )}
    </div>
  );
}
