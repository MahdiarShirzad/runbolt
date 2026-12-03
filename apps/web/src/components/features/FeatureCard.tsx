import type { ReactNode } from "react";

export type Feature = {
  icon: ReactNode;
  title: string;
  description: string;
  preview: ReactNode;
  span?: string;
};

/**
 * Capability card used by the /features route. Presentation only — the
 * marketing landing has its own bento grid, but this shared card keeps the
 * capability page's existing layout and content intact.
 */
export function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <article
      className={`group relative flex h-full flex-col rounded-lg border border-line bg-surface/60 p-5 transition-colors duration-300 hover:border-line-strong hover:bg-surface ${feature.span ?? ""}`}
    >
      <div className="mb-3.5 flex items-center justify-between">
        <h3 className="font-display text-[15px] font-semibold tracking-tight">{feature.title}</h3>
        <span className="text-muted transition-colors duration-300 group-hover:text-primary">
          {feature.icon}
        </span>
      </div>
      <p className="text-sm leading-relaxed text-muted">{feature.description}</p>
      <div className="mt-5 flex-1 rounded-md border border-line/60 bg-code/60 p-3.5 pt-4 transition-colors duration-300 group-hover:border-line/80">
        {feature.preview}
      </div>
    </article>
  );
}
