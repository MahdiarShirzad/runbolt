# RunBolt landing redesign — brief

Status: implementation brief for `feat/landing-redesign` · route `/` (`apps/web`)

> `docs/landing-audit.md` was referenced as ground truth but does not exist in the repo or its git history. This brief is based on the live source (page, landing components, kit, globals, builder nodes) and the issues listed in the request.

## 1. Concept

**Watch your workflow run.**

The page behaves like one execution. A volt signal enters at the hero, rides a fixed execution rail down the left margin, and activates each section as a node: **trigger → route → execute → observe → complete**. Sections are stages of a run, not a stack of marketing blocks.

The signature idea is spent in three places only:

1. the hero's live execution demo (real canvas + log + trace),
2. the pinned Build → Run → Observe story,
3. the completion moment in the final CTA.

Everything else is disciplined: one type system, one 12-column grid, one accent, hairline structure, and motion that reveals hierarchy rather than decorating it.

Positioning: a finished, confident product for engineers. No roadmap, no "planned/shipped" labels, no demo disclaimers, no fake logos, customers, testimonials or compliance badges.

## 2. Headline options

1. **Design the graph. Watch it run.** ← selected
2. From trigger to trace. Nothing in between.
3. Orchestration you can see.

Why 1: it states the two halves of the product (visual DAG builder + execution engine) in six words, and it literally names the page's scroll concept. 2 is strong but leads with jargon; 3 is true but generic.

Subhead: *Runbolt is workflow orchestration for engineering teams: a visual DAG builder, an async execution engine, and a trace for every step. Retries, exponential backoff, and idempotent triggers are built in.*

## 3. Final page structure

| # | Section | Job | Rendering |
|---|---------|-----|-----------|
| 0 | Navbar | Existing routes untouched; logo `priority`; scroll state only | server + 2 small islands |
| 1 | Hero | Headline, one dominant CTA, quiet docs link, copyable install, full-width live execution demo (canvas + log + trace), Run again, retry simulation | server shell + 1 client demo |
| 2 | Positioning band | "Between simple queues and heavy workflow engines" spectrum + 3 value statements | server |
| 3 | Sticky story (centerpiece) | Pinned product visual transforms Build → Run → Observe against scroll steps, progress tied to active step | server content + 1 client island |
| 4 | Bento features | Builder, monitoring, API, workers, observability, security; cursor spotlight + micro-visuals | server + spotlight client |
| 5 | Node library | Horizontal, snap-scrolling rail of real node visuals/colors | server |
| 6 | Developer experience | TypeScript / CLI / REST tabs with roving tabindex, Home/End/arrows, copy, line reveal | server code + 1 client tabs island |
| 7 | Architecture | Animated request → queue → worker → observability diagram + retry ladder | server |
| 8 | Numbers & trust | Four animated counters + capability facts (no invented social proof) | server + counter island |
| 9 | Final CTA + footer | Signal reaches the end node, run completes, closing CTA | server |

Removed from the old page: ambient background stack (comets/bursts/grid drift), duplicate workflow canvas below the fold, accordion pipeline, contradictory CTA fine print, "All systems operational" pill.

## 4. Grid, type, spacing

- **Container** 72rem (1152px), gutters 20px mobile / 32px ≥640px. 12-column grid at ≥1024px, 6 at tablet, 1 at mobile.
- **Type** Sora display, IBM Plex Sans body, JetBrains Mono metadata.
  - Hero: `clamp(2.85rem, 6.15vw, 5.6rem)`, weight 700, tracking `-0.048em`, leading `0.96`.
  - Section display: `clamp(2rem, 3.6vw, 3.25rem)`, 600, tracking `-0.03em`, leading `1.05`.
  - Body 15.5–17px / 1.7. Metadata mono 10–12px, tracking `0.14em` for labels.
  - `--color-faint` is never used for meaningful text; muted (`#8c97ab`, AA) is the floor for small copy.
- **Spacing** section rhythm `py-20 / sm:py-24 / lg:py-28`; intra-section steps 12/16/24; no `py-32` stacks. Hairline dividers replace empty vertical gaps.
- **Surfaces** ink base, 1px `line` hairlines, gradient surface + inner top highlight for depth. Small radii only (4/6/10/12px). No large blurred colour fields.
- **Tokens** extended additively in `globals.css` (`--color-muted-strong`, `--color-volt-soft`, `--color-volt-deep`, `--color-surface-veil`, `--ease-signal`); no existing token renamed or changed.

## 5. Motion spec

All motion is transform/opacity except the explicitly requested SVG line draws. Every animation has a static final state as the base style; scroll timelines are applied only inside `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`.

| Section | Trigger | Motion | Duration / easing | Reduced motion |
|---|---|---|---|---|
| Hero copy | load | line mask-up, 3 stagger steps | 700ms, 80ms stagger, `--ease-out-expo` | static |
| Hero demo | in view (IO) + rAF clock | node activation, log reveal, trace bars, signal on edges; auto-loop 2.6s after completion | 3.2s success / 4.5s retry timeline; 120ms UI transitions | completed run, no loop, no tilt |
| Hero visual | pointer | ≤2° tilt + 6px parallax, rAF-throttled, fine pointers only | follow pointer, 400ms settle | none |
| Section headers | `view()` entry | 10px rise, opacity .55→1 | 1ms scroll-timeline segment / CSS range | final state |
| Story | scroll into each step (IO) | sticky visual swaps stage, active marker + progress fill, crossfade | 350ms `--ease-out` | sticky disabled, each stage inline and static |
| Rail | root scroll | fill scales Y with page progress (scroll timeline); section markers activate via IO | linear with scroll | rail static, no fill animation |
| Bento | pointer enter | cursor-follow radial spotlight (CSS vars, rAF); micro visuals run on hover | 200ms opacity / 600ms internal loops | spotlight off; visuals static |
| Node rail | scroll / hover | snap scroll, card lift 2px, edge signal | 250ms | static |
| DX tabs | click / keys | panel line reveal, 22ms stagger | 380ms | instant panel swap |
| Architecture | `view()` entry | connectors draw via stroke-dashoffset; retry bars scaleX | 1.2s `--ease-out-expo` | fully drawn |
| Counters | IO once | 0→value | 1.1s `--ease-out` | final value |
| CTA completion | `view()` entry | end node ring + run-complete underline draw | 1.4s | fully drawn |

Timers stop when the demo leaves the viewport or the tab is hidden (rAF clock pauses; auto-restart is cancelled). No scroll-jacking, no per-frame work outside rAF, no layout-affecting animation.

## 6. Component inventory

**New**
- `src/content/landing.ts` — all landing copy/data, typed.
- `src/components/ui/code-block.tsx` — single code surface + highlighter + token palette (replaces landing + docs CodeBlock).
- `src/components/ui/status-badge.tsx` — single run/node status badge (landing pills, dashboard inline variants).
- `src/components/ui/spotlight-card.tsx` — cursor spotlight island.
- `src/components/landing/WorkflowNode.tsx` — presentational node card using real node tokens/icons (no `@xyflow/react`).
- `src/components/landing/ExecutionDemo.tsx` — hero live run island.
- `src/components/landing/ScrollStory.tsx` — pinned story island; receives the three server-rendered visuals as props.
- `src/components/landing/StoryVisual.tsx` — server-rendered Build / Run / Observe visual states.
- `src/components/landing/CodeTabs.tsx` — small tab controller; all code panels are server-rendered and passed as props.
- `src/components/landing/ExecutionRail.tsx` — page-margin progress rail island.
- `src/components/landing/Counter.tsx` — count-up island.
- `src/components/landing/Positioning.tsx`, `Bento.tsx`, `NodeShowcase.tsx`, `Architecture.tsx`, `Metrics.tsx`, `Magnetic.tsx`.

**Changed**
- `Hero.tsx` (server shell), `DeveloperExperience.tsx` (server section + `CodeTabs` island), `CTASection.tsx` (shared, API preserved), `Navbar.tsx` (logo priority, chrome), `Footer.tsx` (status pill removed, data from content), `Reveal.tsx` (safe final-state base), `globals.css`, `app/page.tsx` (composition + JSON-LD), `layout.tsx` (font weights trimmed), `ui/kit.tsx` (single button refined).

**Deleted**
- `landing/BuilderMock.tsx`, `landing/WorkflowCanvas.tsx`, `landing/Features.tsx`, `landing/ExecutionPipeline.tsx`, `landing/CodeBlock.tsx`, `docs/CodeBlock.tsx` (consolidated), plus obsolete keyframes and icon-only CSS.

**Unchanged behaviour**: `/features`, `/pricing`, `/about`, `/contact`, `/careers`, `/blog`, `/security`, legal, `/login`, `/register`, `/docs/*`; Navbar/Footer/CTASection public props; sitemap/robots; dashboard/builder/auth/api.

## 7. Library decision

**No motion library.** CSS scroll-driven animations handle view/scroll-linked reveals, rail fill, line draws and retry bars; three small IntersectionObserver islands handle active-step, rail markers and counters; rAF handles the demo clock, tilt and spotlight. This adds **0 KB** of dependencies. For reference, `motion` (framer-motion successor) is ~34 KB gzipped for the React entry, and GSAP + ScrollTrigger is ~28 KB gzipped before plugins — both would exceed the cost of the ~6 KB of hand-written hooks here and would not improve the core effect.

## 8. Copy deck (abridged)

- **Eyebrow** Workflow orchestration for engineers
- **H1** Design the graph. Watch it run.
- **Sub** Runbolt is workflow orchestration for engineering teams: a visual DAG builder, an async execution engine, and a trace for every step. Retries, exponential backoff, and idempotent triggers are built in.
- **CTAs** Start building · View documentation
- **Install** `npm install @runbolt/sdk`
- **Positioning** Between simple queues and heavy workflow engines.
  - Graph-native — A DAG, not a chain. Branch, fan out, and join with explicit edges.
  - Async by default — Every step runs on a durable queue with retries, backoff, and a dead-letter path.
  - Observable end to end — Per-node timing, inputs, outputs, and logs for every execution.
- **Story**
  - 01 Build — Compose the run. Start from a trigger, then wire HTTP calls, conditions, transforms, and workers. Every node is typed and every edge is explicit, so the graph is the source of truth.
  - 02 Run — Let the engine move. Triggers are idempotent and safe to retry. Steps execute asynchronously; failures back off exponentially, and work that cannot succeed lands in a dead-letter queue.
  - 03 Observe — See every step. Each run is a trace with node timing, inputs and outputs, retry attempts, and structured logs. Filter failures, replay a payload, export to your stack.
- **Bento** The graph is the product. / Live state, not a refresh button. / Trigger from anywhere. / Async by default. / Traces you can read. / Credentials stay encrypted.
- **Nodes** Webhook, HTTP request, Condition, Transform, Database, Queue, Worker, Delay.
- **DX** An API you would design yourself. Typed SDK, CLI and REST; idempotency keys; streamed logs.
- **Architecture** From event to trace, without a black box.
- **Numbers** 18 node types · 3 retries per step · 8s backoff cap · 100% of steps traced.
- **CTA** Give your workflows somewhere to run. / Start building / View documentation.
- **Removed** "exactly-once", "static demo · no signup required", "All systems operational", every roadmap/status claim.

## 9. Verification plan

`tsc --noEmit`, `npm run lint`, `npm run test`, `npm run build` after each phase. Playwright screenshots at 375 / 768 / 1024 / 1440 / 1920 into `docs/landing-screenshots/after/`, plus scroll-story frames. Bundle measured as the sum of uncompressed JS chunks referenced by the prerendered `/` HTML: **635.8 KB before → 632.3 KB after (−3.5 KB)**; the same method is used for both, so the comparison is like-for-like.

## 10. Verification result

- `tsc --noEmit`: pass. `eslint`: pass. `vitest`: 57/57 pass. `next build`: pass.
- Playwright at all five widths: no horizontal page scroll, no console/page errors, one `h1`, expected landmarks.
- LCP is the hero `H1` span; measured CLS ≈ 0.0026.
- Tabs: ArrowLeft/Right, Home, End, roving tabindex, one visible panel; verified in a real browser.
- Hero: auto-run, Run again, retry path (502 → backoff → attempt 2) and pause-when-offscreen verified; retry resets the clock correctly.
- Reduced motion: pin removed, inline story visible, hero line animation off, rail static.
- Known limitations: the mobile code panel scrolls horizontally inside its own surface (not the page); dashboard status-badge changes are typechecked and built but not visually exercised without an authenticated account; screenshots are Chromium only.
