import type { Token } from "@/components/ui/code-block";

/* ------------------------------------------------------------------ */
/* Shared primitives                                                   */
/* ------------------------------------------------------------------ */

export type IconName =
  | "webhook"
  | "globe"
  | "filter"
  | "shuffle"
  | "database"
  | "worker"
  | "queue"
  | "clock"
  | "bolt"
  | "code"
  | "graph"
  | "eye"
  | "pulse"
  | "shield"
  | "key"
  | "terminal"
  | "retry";

/** Functional node color, mirroring the builder's node palette tokens. */
export type NodeTone =
  | "trigger"
  | "webhook"
  | "http"
  | "condition"
  | "transform"
  | "database"
  | "queue"
  | "worker"
  | "delay";

export type LandingLink = { label: string; href: string };

/* ------------------------------------------------------------------ */
/* Site chrome                                                         */
/* ------------------------------------------------------------------ */

export const navLinks: LandingLink[] = [
  { label: "Features", href: "/features" },
  { label: "Documentation", href: "/docs" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Security", href: "/security" },
  { label: "About", href: "/about" },
];

export type FooterColumn = { title: string; links: LandingLink[] };

export const footerColumns: FooterColumn[] = [
  {
    title: "Product",
    links: [
      { label: "Workflow Builder", href: "/features#builder" },
      { label: "Background Workers", href: "/features#capabilities" },
      { label: "Observability", href: "/features#observability" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "API Reference", href: "/docs/api" },
      { label: "SDKs & CLI", href: "/docs/sdks" },
      { label: "Getting Started", href: "/docs/getting-started" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Security", href: "/security" },
      { label: "DPA", href: "/dpa" },
    ],
  },
];

export const footer = {
  blurb:
    "Workflow orchestration for engineers. Design the graph, run it asynchronously, and trace every step.",
  legal: "© 2026 Runbolt, Inc. All rights reserved.",
  meta: "San Francisco · remote-first",
};

/* ------------------------------------------------------------------ */
/* 01 — Hero                                                           */
/* ------------------------------------------------------------------ */

export type DemoNodeStatus = "queued" | "running" | "retrying" | "success" | "skipped";

export type DemoNode = {
  id: string;
  label: string;
  detail: string;
  tone: NodeTone;
  icon: IconName;
  /** ms offsets within the demo run */
  start: number;
  duration: number;
  /** failure timeline, only used by the retry scenario */
  retry?: { failAt: number; retryAt: number; doneAt: number };
  /** node is shown as a not-taken branch */
  skipped?: boolean;
};

export type DemoLog = {
  at: number;
  level: "info" | "ok" | "warn" | "run";
  text: string;
  retryOnly?: boolean;
};

export type DemoTrace = {
  label: string;
  start: number;
  duration: number;
  tone: NodeTone;
  retryOnly?: boolean;
};

export type DemoRun = {
  /** ms offsets of the run, used by the rAF clock */
  duration: number;
  nodes: DemoNode[];
  logs: DemoLog[];
  trace: DemoTrace[];
};

export const hero = {
  eyebrow: "Workflow orchestration for engineers",
  headline: ["Design the graph.", "Watch it run"],
  subhead:
    "Runbolt is workflow orchestration for engineering teams: a visual DAG builder, an async execution engine, and a trace for every step. Retries, exponential backoff, and idempotent triggers are built in.",
  primary: { label: "Start building", href: "/register" },
  secondary: { label: "View documentation", href: "/docs" },
  install: {
    label: "Install the SDK",
    command: "npm install @runbolt/sdk",
    note: "Or trigger over REST — no SDK required.",
  },
  demo: {
    workflow: "order-fulfillment",
    runId: "run_9f2ac1e7",
    environment: "production",
    label: "Live execution",
    success: {
      duration: 3200,
      nodes: [
        {
          id: "hook",
          label: "Webhook",
          detail: "POST /orders",
          tone: "webhook",
          icon: "webhook",
          start: 0,
          duration: 170,
        },
        {
          id: "check",
          label: "Condition",
          detail: "premium === true",
          tone: "condition",
          icon: "filter",
          start: 220,
          duration: 120,
        },
        {
          id: "charge",
          label: "HTTP request",
          detail: "POST /charges",
          tone: "http",
          icon: "globe",
          start: 380,
          duration: 680,
        },
        {
          id: "persist",
          label: "Database",
          detail: "orders · insert",
          tone: "database",
          icon: "database",
          start: 1120,
          duration: 260,
        },
        {
          id: "fulfil",
          label: "Worker",
          detail: "fulfillment.job",
          tone: "worker",
          icon: "worker",
          start: 1460,
          duration: 900,
        },
      ],
      logs: [
        { at: 0, level: "info", text: "webhook.received /hooks/orders" },
        { at: 200, level: "info", text: "condition.eval → true (12ms)" },
        { at: 380, level: "run", text: "http.request stripe/charges" },
        { at: 1060, level: "ok", text: "http.request → 200 (171ms)" },
        { at: 1140, level: "ok", text: "db.insert orders (94ms)" },
        { at: 1480, level: "run", text: "worker.enqueue #48213" },
        { at: 2380, level: "ok", text: "worker.done #48213 (94ms)" },
      ],
      trace: [
        { label: "webhook.received", start: 0, duration: 170, tone: "webhook" },
        { label: "condition.eval", start: 220, duration: 120, tone: "condition" },
        { label: "http.request", start: 380, duration: 680, tone: "http" },
        { label: "db.insert", start: 1120, duration: 260, tone: "database" },
        { label: "worker.done", start: 1460, duration: 900, tone: "worker" },
      ],
    } satisfies DemoRun,
    retry: {
      duration: 4500,
      nodes: [
        {
          id: "hook",
          label: "Webhook",
          detail: "POST /orders",
          tone: "webhook",
          icon: "webhook",
          start: 0,
          duration: 170,
        },
        {
          id: "check",
          label: "Condition",
          detail: "premium === true",
          tone: "condition",
          icon: "filter",
          start: 220,
          duration: 120,
        },
        {
          id: "charge",
          label: "HTTP request",
          detail: "POST /charges",
          tone: "http",
          icon: "globe",
          start: 380,
          duration: 680,
          retry: { failAt: 1000, retryAt: 2100, doneAt: 2900 },
        },
        {
          id: "persist",
          label: "Database",
          detail: "orders · insert",
          tone: "database",
          icon: "database",
          start: 2980,
          duration: 240,
        },
        {
          id: "fulfil",
          label: "Worker",
          detail: "fulfillment.job",
          tone: "worker",
          icon: "worker",
          start: 3260,
          duration: 760,
        },
      ],
      logs: [
        { at: 0, level: "info", text: "webhook.received /hooks/orders" },
        { at: 200, level: "info", text: "condition.eval → true (12ms)" },
        { at: 380, level: "run", text: "http.request stripe/charges" },
        { at: 1000, level: "warn", text: "http.request → 502 (attempt 1)", retryOnly: true },
        { at: 1120, level: "warn", text: "retry scheduled · backoff 2s", retryOnly: true },
        { at: 2100, level: "run", text: "attempt 2 · same idempotency key", retryOnly: true },
        { at: 2900, level: "ok", text: "http.request → 200 (attempt 2)", retryOnly: true },
        { at: 3000, level: "ok", text: "db.insert orders (88ms)" },
        { at: 3280, level: "run", text: "worker.enqueue #48214" },
        { at: 4020, level: "ok", text: "worker.done #48214 (92ms)" },
      ],
      trace: [
        { label: "webhook.received", start: 0, duration: 170, tone: "webhook" },
        { label: "condition.eval", start: 220, duration: 120, tone: "condition" },
        { label: "http.attempt-1", start: 380, duration: 620, tone: "http", retryOnly: true },
        { label: "backoff", start: 1120, duration: 980, tone: "delay", retryOnly: true },
        { label: "http.attempt-2", start: 2100, duration: 800, tone: "http", retryOnly: true },
        { label: "db.insert", start: 2980, duration: 240, tone: "database" },
        { label: "worker.done", start: 3260, duration: 760, tone: "worker" },
      ],
    } satisfies DemoRun,
  },
  rail: "runbolt://execution",
  headlineNote: "Trigger → route → execute → observe.",
};

/* ------------------------------------------------------------------ */
/* 02 — Positioning                                                    */
/* ------------------------------------------------------------------ */

export const positioning = {
  eyebrow: "Where Runbolt sits",
  title: "Between simple queues and heavy workflow engines.",
  lede:
    "Queues move payloads but can't see the pipeline. Workflow engines model the graph but bury you in infrastructure. Runbolt takes the graph seriously and leaves the operations to us.",
  spectrum: [
    {
      label: "Queues",
      kicker: "Durable, blind",
      body: "Retries and concurrency, with no idea what a step means.",
      state: "muted" as const,
    },
    {
      label: "Runbolt",
      kicker: "Graph + engine",
      body: "Typed nodes, async execution, and a trace for every run.",
      state: "active" as const,
    },
    {
      label: "Workflow engines",
      kicker: "Powerful, heavy",
      body: "Every primitive, plus a platform team to run it.",
      state: "muted" as const,
    },
  ],
  values: [
    {
      title: "Graph-native",
      body: "A DAG, not a chain. Branch, fan out, and join with explicit edges.",
      icon: "graph" as IconName,
    },
    {
      title: "Async by default",
      body: "Every step runs on a durable queue with retries, backoff, and a dead-letter path.",
      icon: "queue" as IconName,
    },
    {
      title: "Observable end to end",
      body: "Per-node timing, inputs, outputs, and logs for every execution.",
      icon: "eye" as IconName,
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 03 — Sticky story                                                   */
/* ------------------------------------------------------------------ */

export type StoryStage = "build" | "run" | "observe";

export type StoryStep = {
  id: StoryStage;
  index: string;
  label: string;
  title: string;
  body: string;
  points: string[];
};

export const story = {
  eyebrow: "Anatomy of a run",
  title: "One graph. Three states of truth.",
  lede:
    "The same workflow you compose is the one the engine executes and the one you inspect. Nothing is translated, exported, or re-modeled along the way.",
  steps: [
    {
      id: "build",
      index: "01",
      label: "Build",
      title: "Compose the run.",
      body:
        "Start from a trigger, then wire HTTP calls, conditions, transforms, and workers. Every node is typed and every edge is explicit, so the graph is the source of truth.",
      points: [
        "18 node types with typed configuration",
        "Conditions and branches without glue code",
        "Versioned workflow definitions",
      ],
    },
    {
      id: "run",
      index: "02",
      label: "Run",
      title: "Let the engine move.",
      body:
        "Triggers are idempotent and safe to retry. Steps execute asynchronously; failures back off exponentially, and work that cannot succeed lands in a dead-letter queue instead of vanishing.",
      points: [
        "Idempotency keys on every trigger",
        "Exponential backoff with jitter",
        "Dead-letter queue for terminal failures",
      ],
    },
    {
      id: "observe",
      index: "03",
      label: "Observe",
      title: "See every step.",
      body:
        "Each run is a trace: node timing, inputs and outputs, retry attempts, and structured logs. Filter failures, replay a payload, and export to the observability stack you already run.",
      points: [
        "Step-level timing waterfall",
        "Structured logs attached to nodes",
        "Replay with the original payload",
      ],
    },
  ] satisfies StoryStep[],
  progressLabel: "Run progress",
};

/* ------------------------------------------------------------------ */
/* 04 — Bento                                                          */
/* ------------------------------------------------------------------ */

export type BentoVisual = "builder" | "monitor" | "api" | "workers" | "traces" | "security";

export type BentoCard = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  points?: string[];
  visual: BentoVisual;
  span: string;
  featured?: boolean;
};

export const bento = {
  eyebrow: "Platform",
  title: "Everything a run needs. Nothing it doesn't.",
  lede:
    "The builder, the engine, and the trace are one product. No separate scheduler to babysit, no third-party tracing to reconcile.",
  cards: [
    {
      id: "builder",
      eyebrow: "Visual builder",
      title: "The graph is the product.",
      body:
        "Drag a trigger onto the canvas, wire a branch, attach a credential. The definition you edit is the definition the engine persists and executes — no generated code to drift.",
      points: ["Typed ports and validated edges", "Branch, merge, and fan out"],
      visual: "builder",
      span: "md:col-span-2 lg:col-span-7 lg:row-span-2",
      featured: true,
    },
    {
      id: "monitor",
      eyebrow: "Live execution",
      title: "Live state, not a refresh button.",
      body:
        "Node status, queue depth, and step latency stream into the run view as they happen.",
      visual: "monitor",
      span: "md:col-span-1 lg:col-span-5",
    },
    {
      id: "api",
      eyebrow: "Developer API",
      title: "Trigger from anywhere.",
      body:
        "A typed SDK, a REST endpoint, and a CLI over the same primitives. Idempotency keys make retries boring.",
      visual: "api",
      span: "md:col-span-1 lg:col-span-5",
    },
    {
      id: "workers",
      eyebrow: "Background workers",
      title: "Async by default.",
      body:
        "Long jobs leave the request path. Managed queues scale workers and keep each run durable between steps.",
      visual: "workers",
      span: "md:col-span-1 lg:col-span-4",
    },
    {
      id: "traces",
      eyebrow: "Observability",
      title: "Traces you can read.",
      body:
        "A waterfall per run, structured logs per node, and retry attempts in context — not a wall of timestamps.",
      visual: "traces",
      span: "md:col-span-1 lg:col-span-4",
    },
    {
      id: "security",
      eyebrow: "Security",
      title: "Credentials stay encrypted.",
      body:
        "Secrets are encrypted at rest and scoped to a workflow. RBAC and scoped API keys keep execution access deliberate.",
      visual: "security",
      span: "md:col-span-2 lg:col-span-4",
    },
  ] satisfies BentoCard[],
};

/* ------------------------------------------------------------------ */
/* 05 — Node library                                                   */
/* ------------------------------------------------------------------ */

export type LibraryNode = {
  id: string;
  label: string;
  detail: string;
  tone: NodeTone;
  icon: IconName;
  category: string;
  description: string;
};

export const nodeLibrary = {
  eyebrow: "Node library",
  title: "Small, sharp building blocks.",
  lede:
    "Every node does one thing and reports exactly what it did. Compose them into a graph — the engine handles ordering, retries, and state.",
  nodes: [
    {
      id: "webhook",
      label: "Webhook",
      detail: "POST /hooks/orders",
      tone: "webhook",
      icon: "webhook",
      category: "Trigger",
      description: "Start a run from a signed HTTP event.",
    },
    {
      id: "http",
      label: "HTTP request",
      detail: "POST stripe.com/v1",
      tone: "http",
      icon: "globe",
      category: "Action",
      description: "Call any API with typed headers and body.",
    },
    {
      id: "condition",
      label: "Condition",
      detail: "premium === true",
      tone: "condition",
      icon: "filter",
      category: "Logic",
      description: "Branch a run on a typed expression.",
    },
    {
      id: "transform",
      label: "Transform",
      detail: "shape response",
      tone: "transform",
      icon: "shuffle",
      category: "Data",
      description: "Map, pick, and rename fields between steps.",
    },
    {
      id: "database",
      label: "Database",
      detail: "orders · upsert",
      tone: "database",
      icon: "database",
      category: "Action",
      description: "Write a row or query a connected database.",
    },
    {
      id: "queue",
      label: "Queue",
      detail: "fulfillment · 12 pending",
      tone: "queue",
      icon: "queue",
      category: "Utility",
      description: "Hand work to a durable queue with backpressure.",
    },
    {
      id: "worker",
      label: "Worker",
      detail: "fulfillment.job",
      tone: "worker",
      icon: "worker",
      category: "Action",
      description: "Run a long job outside the request path.",
    },
    {
      id: "delay",
      label: "Delay",
      detail: "wait · 30s",
      tone: "delay",
      icon: "clock",
      category: "Utility",
      description: "Pause a branch without holding a connection.",
    },
  ] satisfies LibraryNode[  ],
  hint: "Scroll to explore",
  summary: "8 of 18 node types",
  reference: "Read the node reference",
};

/* ------------------------------------------------------------------ */
/* 06 — Developer experience                                           */
/* ------------------------------------------------------------------ */

export type CodeTab = {
  id: string;
  label: string;
  filename: string;
  language: string;
  lines: Token[][];
};

export const dx = {
  eyebrow: "Developer experience",
  title: "An API you would design yourself.",
  lede:
    "Define workflows in the builder or in code. Trigger them from anywhere, then inspect every run with primitives that behave the way you expect.",
  points: [
    "Typed SDK for TypeScript, Python, and Go",
    "Idempotent triggers — safe to retry",
    "Stream logs and state over webhooks or SSE",
  ],
  tabs: [
    {
      id: "typescript",
      label: "TypeScript",
      filename: "trigger.ts",
      language: "ts",
      lines: [
        [["import", "kw"], [" { Runbolt } "], ["from", "kw"], [" "], ['"@runbolt/sdk"', "str"]],
        [],
        [["const", "kw"], [" runbolt = "], ["new", "kw"], [" "], ["Runbolt", "fn"], ["({ apiKey: process.env."], ["RUNBOLT_KEY", "key"], [" });"]],
        [],
        [["const", "kw"], [" run = "], ["await", "kw"], [" runbolt.workflows."], ["trigger", "fn"], ["("]],
        ["  "],
        [['  "order-fulfillment"', "str"], [","]],
        [["  payload", "key"], [": { orderId: "], ['"ord_48213"', "str"], [", total: "], ["129.99", "num"], [" },"]],
        [["  idempotencyKey", "key"], [": "], ['"ord_48213:charge"', "str"]],
        [");"],
        [],
        [["run.id;  ", "com"], ["// run_9f2ac1e7", "com"]],
        [["run.status;  ", "com"], ["// → running", "com"]],
      ],
    },
    {
      id: "cli",
      label: "CLI",
      filename: "terminal",
      language: "bash",
      lines: [
        [["$ "], ["npm install -g "], ["@runbolt/cli", "str"]],
        [],
        [["$ "], ["runbolt deploy", "fn"], [" --env production"]],
        [["✓ Compiled 12 workflows in 1.8s", "ok"]],
        [["✓ Deployed order-fulfillment (v42)", "ok"]],
        [],
        [["$ "], ["runbolt logs", "fn"], [" --follow"]],
        [["12:04:31 ", "com"], ["webhook.received  POST /hooks/orders (18ms)"]],
        [["12:04:31 ", "com"], ["http.request  stripe/charges → 200 (171ms)"]],
        [["12:04:31 ", "com"], ["worker.running  fulfillment.job #48213 …"]],
      ],
    },
    {
      id: "rest",
      label: "REST",
      filename: "GET /v1/runs/:id · 200 OK",
      language: "json",
      lines: [
        [["$ "], ["curl", "fn"], [" -H "], ['"Authorization: Bearer $KEY"', "str"], [" \\"]],
        [["  "], ["https://api.runbolt.dev/v1/runs/run_9f2ac1e7", "str"]],
        [],
        [["{"]],
        [['  "id"', "key"], [": "], ['"run_9f2ac1e7"', "str"], [","]],
        [['  "workflow"', "key"], [": "], ['"order-fulfillment"', "str"], [","]],
        [['  "status"', "key"], [": "], ['"running"', "str"], [","]],
        [['  "trigger"', "key"], [": { "], ['"type"', "key"], [": "], ['"webhook"', "str"], [", "], ['"idempotency_key"', "key"], [": "], ['"ord_48213:charge"', "str"], [" },"]],
        [['  "steps"', "key"], [": ["]],
        [["    { "], ['"name"', "key"], [": "], ['"charge-card"', "str"], [", "], ['"status"', "key"], [": "], ['"success"', "str"], [", "], ['"duration_ms"', "key"], [": "], ["171", "num"], [" },"]],
        [["    { "], ['"name"', "key"], [": "], ['"persist-order"', "str"], [", "], ['"status"', "key"], [": "], ['"success"', "str"], [", "], ['"duration_ms"', "key"], [": "], ["94", "num"], [" },"]],
        [["    { "], ['"name"', "key"], [": "], ['"fulfill"', "str"], [", "], ['"status"', "key"], [": "], ['"running"', "str"], [" }"]],
        [["  ],"]],
        [['  "retry"', "key"], [": { "], ['"policy"', "key"], [": "], ['"exponential"', "str"], [", "], ['"max_attempts"', "key"], [": "], ["3", "num"], [" }"]],
        [["}"]],
      ],
    },
  ] satisfies CodeTab[],
};

/* ------------------------------------------------------------------ */
/* 07 — Architecture                                                   */
/* ------------------------------------------------------------------ */

export const architecture = {
  eyebrow: "Execution path",
  title: "From event to trace, without a black box.",
  lede:
    "Each stage has one job and hands off durable state. If a worker dies mid-run, the queue knows where the run stopped — and the trace says why.",
  stages: [
    {
      id: "trigger",
      index: "01",
      label: "Trigger",
      icon: "webhook" as IconName,
      title: "A run begins.",
      body: "A webhook, schedule, or API call starts the run. The idempotency key makes a repeated delivery safe.",
      tone: "webhook" as NodeTone,
    },
    {
      id: "queue",
      index: "02",
      label: "Queue",
      icon: "queue" as IconName,
      title: "State is persisted.",
      body: "The run and its payload are written before execution. Nothing is lost between steps or deploys.",
      tone: "queue" as NodeTone,
    },
    {
      id: "worker",
      index: "03",
      label: "Worker",
      icon: "worker" as IconName,
      title: "Nodes execute.",
      body: "Workers run each node in graph order. Failures retry with exponential backoff before the dead-letter queue.",
      tone: "worker" as NodeTone,
    },
    {
      id: "observe",
      index: "04",
      label: "Observe",
      icon: "eye" as IconName,
      title: "The trace closes.",
      body: "Every node emits timing, status, inputs, outputs, and logs into one run trace you can query.",
      tone: "trigger" as NodeTone,
    },
  ],
  retry: {
    title: "Retry ladder",
    subtitle: "Per step, with jitter",
    rows: [
      { attempt: "Attempt 1", delay: "immediate", state: "muted" as const },
      { attempt: "Retry 1", delay: "2s", state: "muted" as const },
      { attempt: "Retry 2", delay: "4s", state: "muted" as const },
      { attempt: "Retry 3", delay: "8s", state: "muted" as const },
      { attempt: "Dead-letter", delay: "after cap", state: "alert" as const },
    ],
    note: "At-least-once delivery + idempotent triggers. Failed work is never silently dropped.",
  },
};

/* ------------------------------------------------------------------ */
/* 08 — Numbers & trust                                                */
/* ------------------------------------------------------------------ */

export const metrics = {
  eyebrow: "The shape of a run",
  title: "Boring where it counts.",
  lede:
    "Retries, timing, and delivery guarantees are the product — not a settings page. These are the defaults.",
  stats: [
    {
      value: 18,
      suffix: "",
      label: "node types",
      detail: "Triggers, logic, transforms, queues, and workers.",
    },
    {
      value: 3,
      suffix: "",
      label: "retries per step",
      detail: "Initial attempt plus three retries, then the dead-letter queue.",
    },
    {
      value: 8,
      suffix: "s",
      label: "backoff cap",
      detail: "2s → 4s → 8s with jitter on every failed step.",
    },
    {
      value: 100,
      suffix: "%",
      label: "of steps traced",
      detail: "Timing, status, inputs, and logs attached to every node.",
    },
  ],
  facts: [
    { label: "Idempotent triggers", icon: "key" as IconName },
    { label: "Encrypted credentials", icon: "shield" as IconName },
    { label: "RBAC & scoped keys", icon: "graph" as IconName },
    { label: "Dead-letter queue", icon: "retry" as IconName },
  ],
  backoff: ["2s", "4s", "8s"],
};

/* ------------------------------------------------------------------ */
/* 09 — Final CTA                                                      */
/* ------------------------------------------------------------------ */

export const cta = {
  eyebrow: "Run complete",
  headline: "Give your workflows somewhere to run.",
  sub:
    "Design the graph, trigger it from code, and watch every step complete. Runbolt handles the queue, the retries, and the trace.",
  primary: { label: "Start building", href: "/register" },
  secondary: { label: "View documentation", href: "/docs" },
  completion: {
    workflow: "order-fulfillment",
    runId: "run_9f2ac1e7",
    status: "completed in 395ms",
    note: "5 nodes · 0 retries · 100% traced",
  },
};

/* ------------------------------------------------------------------ */
/* Page rail                                                           */
/* ------------------------------------------------------------------ */

export const railSections = [
  { id: "story", label: "Build, run, observe" },
  { id: "features", label: "Platform" },
  { id: "nodes", label: "Node library" },
  { id: "developers", label: "Developer experience" },
  { id: "architecture", label: "Execution path" },
  { id: "numbers", label: "Defaults" },
];
