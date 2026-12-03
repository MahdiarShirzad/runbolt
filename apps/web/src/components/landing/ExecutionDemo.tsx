"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { DemoLog, DemoNode, DemoRun } from "@/content/landing";
import { Button } from "../ui/kit";
import { StatusBadge, type RunStatus } from "../ui/status-badge";
import { NODE_TONE, WorkflowNode } from "./WorkflowNode";
import { KeyIcon, RetryIcon } from "./icons";

type HeroDemo = {
  workflow: string;
  runId: string;
  success: DemoRun;
  retry: DemoRun;
};

const LOG_STYLE: Record<DemoLog["level"], string> = {
  info: "text-highlight",
  ok: "text-ok",
  warn: "text-warn",
  run: "text-volt",
};

function statusFor(node: DemoNode, elapsed: number): RunStatus {
  const end = node.retry ? node.retry.doneAt : node.start + node.duration;
  if (elapsed >= end) return "success";
  if (node.retry) {
    if (elapsed >= node.retry.retryAt) return "running";
    if (elapsed >= node.retry.failAt) return "retrying";
  }
  if (elapsed >= node.start) return "running";
  return "queued";
}

const SHORT_STATUS: Record<RunStatus, string> = {
  success: "ok",
  running: "running",
  retrying: "retry",
  queued: "queued",
  failed: "failed",
  cancelled: "cancelled",
  skipped: "skipped",
  pending: "idle",
};

export function ExecutionDemo({ demo }: { demo: HeroDemo }) {
  const success = demo.success;
  const retry = demo.retry;

  const [mode, setMode] = useState<"success" | "retry">("success");
  const [phase, setPhase] = useState<"running" | "complete">("complete");
  const [elapsed, setElapsed] = useState(success.duration);
  const [runKey, setRunKey] = useState(0);
  const [inView, setInView] = useState(false);
  const [hidden, setHidden] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const pausedAt = useRef(0);
  const resetClock = useRef(false);
  const reducedRef = useRef(false);
  const tiltFrame = useRef(0);

  const run = mode === "retry" ? retry : success;
  const duration = run.duration;
  const active = inView && !hidden;

  const start = useCallback((nextMode: "success" | "retry") => {
    const nextRun = nextMode === "retry" ? demo.retry : demo.success;
    setMode(nextMode);
    setRunKey((value) => value + 1);
    pausedAt.current = 0;
    resetClock.current = true;
    if (reducedRef.current) {
      setElapsed(nextRun.duration);
      setPhase("complete");
      return;
    }
    setElapsed(0);
    setPhase("running");
  }, [demo]);

  /* Reduced motion + visibility + viewport gating. */
  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedRef.current = motionQuery.matches;

    const onMotion = (event: MediaQueryListEvent) => {
      reducedRef.current = event.matches;
    };
    motionQuery.addEventListener("change", onMotion);

    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    const node = rootRef.current;
    const observer =
      node &&
      new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) setInView(entry.isIntersecting);
        },
        { threshold: 0.15 },
      );
    if (node && observer) observer.observe(node);

    return () => {
      motionQuery.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
      cancelAnimationFrame(tiltFrame.current);
    };
  }, []);

  /* The run clock. It only advances while the demo is on screen. */
  useEffect(() => {
    if (phase !== "running" || !active) return;
    let frame = 0;
    resetClock.current = false;
    const beganAt = performance.now() - pausedAt.current;

    const tick = (now: number) => {
      const next = now - beganAt;
      if (next >= duration) {
        setElapsed(duration);
        setPhase("complete");
        return;
      }
      setElapsed(next);
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      if (resetClock.current) {
        pausedAt.current = 0;
        return;
      }
      pausedAt.current = Math.min(performance.now() - beganAt, duration);
    };
  }, [phase, active, duration, runKey]);

  /* Looping auto-run. Cancelled off-screen, in hidden tabs, and for reduced motion. */
  useEffect(() => {
    if (phase !== "complete" || !active || reducedRef.current) return;
    const timer = window.setTimeout(() => start(mode), 2600);
    return () => window.clearTimeout(timer);
  }, [phase, active, mode, start]);

  const nodes = run.nodes;
  const logs = useMemo(
    () => run.logs.filter((log) => !log.retryOnly || mode === "retry"),
    [run.logs, mode],
  );
  const trace = useMemo(
    () => run.trace.filter((span) => !span.retryOnly || mode === "retry"),
    [run.trace, mode],
  );
  const visibleLogs = logs.filter((log) => elapsed >= log.at);

  const retryingNode = nodes.find(
    (node) => node.retry && elapsed >= node.retry.failAt && elapsed < node.retry.retryAt,
  );
  const currentIndex = nodes.reduce(
    (last, node, index) => (elapsed >= node.start ? index : last),
    0,
  );
  const retries = mode === "retry" && elapsed >= 1120 ? 1 : 0;

  const announcement =
    phase === "complete"
      ? `Run complete. ${nodes.length} steps in ${Math.round(elapsed)} milliseconds${
          retries > 0 ? `, ${retries} retry` : ""
        }.`
      : retryingNode
        ? "Run in progress. HTTP request failed with 502. Retry scheduled with exponential backoff."
        : `Run in progress. Step ${currentIndex + 1} of ${nodes.length}.`;

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reducedRef.current || event.pointerType !== "mouse") return;
    const el = tiltRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    cancelAnimationFrame(tiltFrame.current);
    tiltFrame.current = requestAnimationFrame(() => {
      el.style.transform = `perspective(1800px) rotateX(${(-y * 1.2).toFixed(2)}deg) rotateY(${(x * 1.4).toFixed(2)}deg)`;
    });
  }

  function resetTilt() {
    cancelAnimationFrame(tiltFrame.current);
    if (tiltRef.current) tiltRef.current.style.transform = "";
  }

  return (
    <div ref={rootRef} className="relative w-full">
      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>

      <div
        ref={tiltRef}
        onPointerMove={onPointerMove}
        onPointerLeave={resetTilt}
        style={{ transition: "transform 420ms var(--ease-out)" }}
        className="mx-auto w-full max-w-[1240px]"
      >
        <div className="surface-depth overflow-hidden rounded-xl border border-line/80">
          {/* Run chrome */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line/80 px-3 py-2.5 sm:px-4">
            <p className="flex min-w-0 items-center gap-2 font-mono text-[10.5px] text-muted">
              <span className="flex h-4 w-4 items-center justify-center rounded bg-volt/15 text-volt" aria-hidden>
                <span className="h-1.5 w-1.5 rounded-full bg-volt" />
              </span>
              <span className="truncate">
                runbolt<span className="text-line-strong">/</span>workflows
                <span className="text-line-strong">/</span>
                <span className="text-fg">{demo.workflow}</span>
              </span>
            </p>
            <span className="hidden rounded border border-line bg-ink px-1.5 py-0.5 font-mono text-[9.5px] text-muted sm:inline">
              {demo.runId}
            </span>

            <div className="ml-auto flex items-center gap-1.5">
              <StatusBadge
                status={phase === "complete" ? "success" : retryingNode ? "retrying" : "running"}
                label={phase === "complete" ? "complete" : retryingNode ? "retry" : "live"}
                className="mr-1"
              />
              <Button
                variant="secondary"
                onClick={() => start(mode)}
                className="h-7 gap-1 px-2 text-[10.5px]"
                aria-label="Run this workflow again"
              >
                <RetryIcon width={11} height={11} />
                <span className="hidden sm:inline">Run again</span>
              </Button>
              <Button
                variant="secondary"
                onClick={() => start(mode === "retry" ? "success" : "retry")}
                aria-pressed={mode === "retry"}
                className={`h-7 gap-1 px-2 text-[10.5px] ${
                  mode === "retry" ? "border-warn/40 text-warn" : ""
                }`}
              >
                <span
                  aria-hidden
                  className={`h-1.5 w-1.5 rounded-full ${mode === "retry" ? "bg-warn" : "bg-line-strong"}`}
                />
                Retry path
              </Button>
            </div>
          </div>

          <div className="grid min-w-0 xl:grid-cols-[minmax(0,1fr)_300px]">
            {/* Canvas */}
            <div className="relative min-w-0 overflow-hidden p-3 sm:p-4">
              <div className="canvas-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden />
              <div className="relative">
                <div className="mb-2.5 flex items-center justify-between gap-3 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                  <span>Execution path</span>
                  <span className="text-muted-strong">
                    {nodes.length} nodes · {mode === "retry" ? "retry policy on" : "concurrency 1"}
                  </span>
                </div>

                <ol className="grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
                  {nodes.map((node, index) => {
                    const status = statusFor(node, elapsed);
                    const detail =
                      status === "retrying"
                        ? `${node.detail} · backoff 2s`
                        : node.retry && elapsed >= node.retry.retryAt && elapsed < node.retry.doneAt
                          ? `${node.detail} · attempt 2`
                          : node.detail;
                    return (
                      <li key={node.id} className="relative min-w-0">
                        {index > 0 && (
                          <span
                            aria-hidden
                            className="absolute -left-2 top-1/2 hidden h-px w-2 bg-line-strong lg:block"
                          />
                        )}
                        <WorkflowNode
                          label={node.label}
                          detail={detail}
                          tone={node.tone}
                          icon={node.icon}
                          status={status}
                          statusLabel={SHORT_STATUS[status]}
                          compactStatus
                        />
                      </li>
                    );
                  })}
                </ol>

                <div className="mt-2.5 flex min-h-[30px] flex-wrap items-center gap-x-3 gap-y-1 rounded-md border border-line/60 bg-ink/70 px-2.5 py-1.5 font-mono text-[10px]">
                  {retryingNode ? (
                    <span className="flex items-center gap-1.5 text-warn">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-warn" aria-hidden />
                      502 from stripe/charges · retry 1 of 3 · backoff 2s
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-muted">
                      <KeyIcon width={11} height={11} className="text-muted-strong" />
                      idempotency:{" "}
                      <span className="text-muted-strong">ord_48213:charge</span>
                    </span>
                  )}
                  <span className="ml-auto hidden text-muted sm:inline">
                    {phase === "complete" ? "run persisted" : "state streamed"}
                  </span>
                </div>
              </div>
            </div>

            {/* Live log */}
            <aside
              className="flex min-w-0 flex-col border-t border-line/80 bg-code/70 xl:border-l xl:border-t-0"
              aria-label="Execution log"
            >
              <div className="flex items-center justify-between border-b border-line/60 px-3 py-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                <span>Execution log</span>
                <span className="text-muted-strong">{visibleLogs.length} events</span>
              </div>
              <div className="flex min-h-[190px] flex-1 flex-col overflow-hidden p-3 font-mono text-[10px] leading-[18px]">
                {visibleLogs.map((log) => (
                  <p key={`${log.at}-${log.text}`} className="flex gap-2 whitespace-nowrap">
                    <span className="shrink-0 text-muted-strong">
                      +{(log.at / 1000).toFixed(2)}s
                    </span>
                    <span className={`shrink-0 ${LOG_STYLE[log.level]}`}>
                      {log.level === "ok" ? " OK " : log.level === "warn" ? "WARN" : log.level === "run" ? "RUN " : "INFO"}
                    </span>
                    <span className="truncate text-code-text">{log.text}</span>
                  </p>
                ))}
                {visibleLogs.length === 0 ? (
                  <p className="text-muted">queued · waiting for worker</p>
                ) : null}
              </div>
            </aside>
          </div>

          {/* Trace */}
          <div className="border-t border-line/80 bg-raised/30 px-3 py-3 sm:px-4">
            <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[9.5px] text-muted">
              <span className="uppercase tracking-[0.14em]">Trace · {demo.runId}</span>
              <span className="ml-auto">
                elapsed{" "}
                <span className="tnum text-fg">{Math.round(Math.min(elapsed, duration))}ms</span>
                <span className="mx-1.5 text-line-strong">/</span>
                retries <span className="tnum text-fg">{retries}</span>
              </span>
            </div>
            <div className="min-h-[86px] space-y-1.5">
              {trace.map((span) => {
                const progress = Math.max(
                  0,
                  Math.min(1, (elapsed - span.start) / Math.max(span.duration, 1)),
                );
                return (
                  <div key={span.label} className="flex items-center gap-2">
                    <span className="w-28 shrink-0 truncate font-mono text-[9.5px] text-muted sm:w-32">
                      {span.label}
                    </span>
                    <div className="relative h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-code">
                      <span
                        className={`absolute inset-y-0 rounded-full ${NODE_TONE[span.tone].bar}`}
                        style={{
                          left: `${(span.start / duration) * 100}%`,
                          width: `${(span.duration / duration) * 100}%`,
                          transform: `scaleX(${progress.toFixed(3)})`,
                          transformOrigin: "left center",
                        }}
                      />
                    </div>
                    <span className="tnum w-11 shrink-0 text-right font-mono text-[9px] text-muted">
                      {Math.round(span.duration * progress)}ms
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
