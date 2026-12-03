import { dx } from "@/content/landing";
import { SectionHeader } from "../ui/kit";
import { TokenCode } from "../ui/code-block";
import { CheckIcon } from "./icons";
import { CodeTabs } from "./CodeTabs";

/**
 * Developer experience — section copy and all three panels are server-
 * rendered. Only the tab controller hydrates.
 */
export function DeveloperExperience() {
  return (
    <section
      id="developers"
      className="relative border-t border-line/60 py-20 sm:py-24 lg:py-28"
      aria-labelledby="devex-heading"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeader
            id="devex-heading"
            eyebrow={dx.eyebrow}
            title={dx.title}
            lede={dx.lede}
            size="display"
            className="max-w-xl"
          />
          <ul className="mt-6 space-y-2.5">
            {dx.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-[13.5px] text-fg">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-ok/12 text-ok">
                  <CheckIcon width={9} height={9} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <CodeTabs
            tabs={dx.tabs.map(({ id, label }) => ({ id, label }))}
            panels={dx.tabs.map((tab) => (
              <TokenCode
                key={tab.id}
                lines={tab.lines}
                title={tab.filename}
                className="min-w-0"
              />
            ))}
          />

          <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[9.5px] text-muted">
            <span className="text-muted-strong">ship it</span>
            <span aria-hidden className="h-px w-4 bg-line" />
            <span>idempotent triggers</span>
            <span aria-hidden className="text-line-strong">/</span>
            <span>typed payloads</span>
            <span aria-hidden className="text-line-strong">/</span>
            <span>streamed logs</span>
          </p>
        </div>
      </div>
    </section>
  );
}
