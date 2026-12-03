import type { ExecutionStatus, TriggerType, WorkflowStatus } from "@/lib/dashboard/types";
import { StatusBadge as SharedStatusBadge } from "@/components/ui/status-badge";

/**
 * Run-level status now renders through the single shared status primitive.
 * Labels, colours and the running blink match the previous implementation.
 */
export function StatusBadge({ status }: { status: ExecutionStatus }) {
  return <SharedStatusBadge status={status} variant="inline" />;
}

const workflowStatus: Record<WorkflowStatus, { dot: string; text: string; label: string }> = {
  active: { dot: "bg-ok", text: "text-ok", label: "Active" },
  paused: { dot: "bg-state-paused", text: "text-muted", label: "Paused" },
};

export function WorkflowStatusBadge({ status }: { status: WorkflowStatus }) {
  const style = workflowStatus[status];
  return (
    <span className={`inline-flex items-center gap-1.5 text-[12.5px] ${style.text}`}>
      <span className={`h-[7px] w-[7px] rounded-full ${style.dot}`} aria-hidden />
      {style.label}
    </span>
  );
}

const triggerLabels: Record<TriggerType, string> = {
  webhook: "webhook",
  schedule: "schedule",
  api: "api",
  manual: "manual",
};

export function TriggerBadge({ trigger }: { trigger: TriggerType }) {
  return (
    <span className="inline-flex items-center rounded border border-line bg-ink px-1.5 py-0.5 font-mono text-[10.5px] text-muted">
      {triggerLabels[trigger]}
    </span>
  );
}
