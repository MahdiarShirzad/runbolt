/**
 * One status vocabulary for runs, nodes and the marketing visuals.
 *
 * `variant="pill"` is the compact monospace badge used inside node cards and
 * dense run views. `variant="inline"` is the dot + label used in tables and
 * inspectors. Both render identical status colors to the execution UI.
 */
export type RunStatus =
  | "success"
  | "failed"
  | "running"
  | "retrying"
  | "queued"
  | "cancelled"
  | "skipped"
  | "pending";

type StatusStyle = {
  label: string;
  text: string;
  dot: string;
  pill: string;
  pulse?: boolean;
};

const STATUS: Record<RunStatus, StatusStyle> = {
  success: {
    label: "Succeeded",
    text: "text-ok",
    dot: "bg-ok",
    pill: "bg-ok/12 text-ok",
  },
  failed: {
    label: "Failed",
    text: "text-bad",
    dot: "bg-bad",
    pill: "bg-bad/12 text-bad",
  },
  running: {
    label: "Running",
    text: "text-volt",
    dot: "bg-volt",
    pill: "bg-volt/12 text-volt",
    pulse: true,
  },
  retrying: {
    label: "Retrying",
    text: "text-warn",
    dot: "bg-warn",
    pill: "bg-warn/12 text-warn",
  },
  queued: {
    label: "Queued",
    text: "text-muted",
    dot: "bg-state-queued",
    pill: "bg-raised text-muted",
  },
  cancelled: {
    label: "Cancelled",
    text: "text-muted",
    dot: "bg-state-cancelled",
    pill: "bg-raised text-muted",
  },
  skipped: {
    label: "Skipped",
    text: "text-muted",
    dot: "bg-state-skipped",
    pill: "bg-raised/70 text-muted",
  },
  pending: {
    label: "Not executed",
    text: "text-muted-strong",
    dot: "bg-state-idle",
    pill: "bg-raised/70 text-muted",
  },
};

export function statusLabel(status: RunStatus): string {
  return STATUS[status].label;
}

export function StatusBadge({
  status,
  variant = "pill",
  label,
  className = "",
}: {
  status: RunStatus;
  variant?: "pill" | "inline";
  label?: string;
  className?: string;
}) {
  const style = STATUS[status];
  const text = label ?? style.label;

  if (variant === "inline") {
    return (
      <span className={`inline-flex items-center gap-1.5 text-[12.5px] font-medium ${style.text} ${className}`}>
        <span
          className={`h-[7px] w-[7px] rounded-full ${style.dot} ${style.pulse ? "blink" : ""}`}
          aria-hidden
        />
        {text}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[9px] leading-4 ${style.pill} ${className}`}
    >
      {style.pulse ? (
        <span className={`blink h-1 w-1 rounded-full ${style.dot}`} aria-hidden />
      ) : (
        <span className={`h-1 w-1 rounded-full ${style.dot}`} aria-hidden />
      )}
      {text}
    </span>
  );
}
