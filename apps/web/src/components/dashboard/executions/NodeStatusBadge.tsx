import type { NodeExecutionStatus } from "@/lib/dashboard/execution-debug";
import { StatusBadge } from "@/components/ui/status-badge";

const STATUS_MAP: Record<
  NodeExecutionStatus,
  { runStatus: "success" | "failed" | "running" | "skipped" | "pending"; label: string }
> = {
  success: { runStatus: "success", label: "Succeeded" },
  failed: { runStatus: "failed", label: "Failed" },
  running: { runStatus: "running", label: "Running" },
  skipped: { runStatus: "skipped", label: "Skipped" },
  pending: { runStatus: "pending", label: "Not executed" },
};

export function nodeStatusLabel(status: NodeExecutionStatus): string {
  return STATUS_MAP[status].label;
}

/** Status pill for a single node execution (distinct from the run-level badge). */
export function NodeStatusBadge({
  status,
  className = "",
}: {
  status: NodeExecutionStatus;
  className?: string;
}) {
  const mapped = STATUS_MAP[status];
  return (
    <StatusBadge
      status={mapped.runStatus}
      variant="inline"
      label={mapped.label}
      className={className}
    />
  );
}
