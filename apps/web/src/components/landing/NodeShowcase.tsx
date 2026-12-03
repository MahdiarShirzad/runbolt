import Link from "next/link";
import { nodeLibrary } from "@/content/landing";
import { SectionHeader } from "../ui/kit";
import { ArrowRightIcon } from "./icons";
import { NODE_TONE, WorkflowNode } from "./WorkflowNode";
import { NodeRail } from "./NodeRail";

/**
 * Node library — a scroll-driven horizontal showcase on wide screens, and a
 * native swipe rail on mobile, touch and reduced-motion. The card markup is
 * server-rendered; only the runway measurement/fallback island hydrates.
 */
export function NodeShowcase() {
  return (
    <NodeRail
      hint={nodeLibrary.hint}
      count={nodeLibrary.nodes.length}
      header={
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            id="nodes-heading"
            eyebrow={nodeLibrary.eyebrow}
            title={nodeLibrary.title}
            lede={nodeLibrary.lede}
            size="display"
            className="max-w-2xl"
          />
          <div className="flex shrink-0 flex-col items-start gap-2 md:items-end">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
              {nodeLibrary.summary}
            </p>
            <Link
              href="/docs"
              className="group inline-flex items-center gap-2 rounded-sm text-[12.5px] font-medium text-volt transition-colors duration-200 hover:text-volt-soft"
            >
              {nodeLibrary.reference}
              <ArrowRightIcon
                width={14}
                height={14}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      }
    >
      {nodeLibrary.nodes.map((node, index) => (
        <li
          key={node.id}
          className="card-lift flex w-[280px] shrink-0 snap-start flex-col rounded-lg border border-line/60 bg-surface/30 p-4 hover:border-line-strong lg:w-[300px] lg:p-5"
        >
          <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em]">
            <span className="text-muted">{node.category}</span>
            <span className="text-muted-strong">{String(index + 1).padStart(2, "0")}</span>
          </div>

          <div className="mt-4">
            <WorkflowNode
              label={node.label}
              detail={node.detail}
              tone={node.tone}
              icon={node.icon}
              status={index === 0 || index === 4 ? "success" : index === 1 ? "running" : undefined}
              statusLabel={index === 0 || index === 4 ? "ok" : index === 1 ? "live" : undefined}
              ports={false}
            />
          </div>

          <p className="pretty mt-4 text-[12.5px] leading-relaxed text-muted">{node.description}</p>

          <div className="mt-auto flex items-center gap-2 border-t border-line/50 pt-3 font-mono text-[9px] text-muted">
            <span className={`h-1.5 w-1.5 rounded-full ${NODE_TONE[node.tone].dot}`} aria-hidden />
            <span className="truncate">in → out</span>
            <span className="ml-auto text-muted-strong">typed</span>
          </div>
        </li>
      ))}
    </NodeRail>
  );
}
