/**
 * Copy sourced verbatim from:
 * https://odin-website-git-ft-additional-pages-alignment-project.vercel.app/competitive-benchmarking/
 */

export const competitors = [
  "Odin AI",
  "Zapier / n8n",
  "UiPath / Workato",
  "Anthropic / Microsoft Copilot",
] as const;

export type Competitor = (typeof competitors)[number];

export type ComparisonRow = {
  feature: string;
  cells: Record<Competitor, string>;
};

export const comparisonRows: ComparisonRow[] = [
  {
    feature: "Mode of Operations",
    cells: {
      "Odin AI":
        "Agentic (Goal-based): You provide data + the ultimate goal; Odin's AI reasons out the path.",
      "Zapier / n8n":
        "Workflow (Node-based): Line-by-line, rigid automation paths.",
      "UiPath / Workato":
        "Orchestrated RPA: Highly structured legacy system automation and deep infrastructure.",
      "Anthropic / Microsoft Copilot":
        "Assistive Chat: A generic productivity sidekick that answers prompts.",
    },
  },
  {
    feature: "Success & Reliability",
    cells: {
      "Odin AI":
        "98% Reliability Target: Built-in Zero-Hallucination Guardrails focused on high-accuracy business data.",
      "Zapier / n8n":
        "Variable: Only as good as the direct API connection; breaks instantly if data formats shift.",
      "UiPath / Workato":
        'High (Deterministic): Highly reliable for repetitive, identical clicks, but completely "dumb" to new data.',
      "Anthropic / Microsoft Copilot":
        "Medium: High risk of hallucination without intense, custom technical RAG tuning.",
    },
  },
  {
    feature: "Professional Services",
    cells: {
      "Odin AI":
        "Expert Strategic Team: 200+ successful deployments; direct consulting on selecting high-ROI projects.",
      "Zapier / n8n":
        "Self-Service / Community: You are entirely on your own or forced to hire a expensive 3rd-party agency.",
      "UiPath / Workato":
        "Heavy Services: Massive up-front implementation costs; completely relies on Global System Integrators (GSIs).",
      "Anthropic / Microsoft Copilot":
        'None: Purely a "bring your own strategy" approach via general help documentation and forums.',
    },
  },
  {
    feature: "Autopilot Capability",
    cells: {
      "Odin AI":
        "Plain English Creation: Build complex agents using natural language instructions. Zero logic-tree mapping.",
      "Zapier / n8n":
        'Rigid Logic: Requires manual mapping of every single "if/then" step. Not truly autonomous.',
      "UiPath / Workato":
        'Hyper-Structured: Requires specialized developers to map "recordings" or write code scripts for bots.',
      "Anthropic / Microsoft Copilot":
        "Prompt-Dependent: Highly limited. Needs a human to actively guide the chat window for every new task.",
    },
  },
  {
    feature: "Ecosystem & Flow",
    cells: {
      "Odin AI":
        "Ecosystem Agnostic: Purpose-built to natively bridge entirely different platforms flawlessly.",
      "Zapier / n8n":
        "Ecosystem Agnostic: Broad app support, but limited to basic data pushes across steps.",
      "UiPath / Workato":
        "Ecosystem Agnostic: Excellent for internal infrastructure, but slow to adapt to multi-cloud applications.",
      "Anthropic / Microsoft Copilot":
        'Walled Garden: Tied to Anthropic/M365 environments. Moving into external "Actions" requires heavy API dev.',
    },
  },
  {
    feature: "Pricing Realities",
    cells: {
      "Odin AI":
        "Flat $10,000 for 2 Workflows: Fully transparent, predictable enterprise pricing with no hidden taxes.",
      "Zapier / n8n":
        'The "Leasing" Model: You lease the tool, but build the house yourself. Real first-year enterprise cost exceeds $40,000.',
      "UiPath / Workato":
        "$80k - $100k+: Extremely high entry barrier. Includes seat, bot, and orchestrator fees. Massive overhead and delays.",
      "Anthropic / Microsoft Copilot":
        'The "Gym" Model: Great potential, but needs $80k+ in internal labor to move past answering questions into true automation.',
    },
  },
];

export const highlightBullets = [
  "Goal-based agentic reasoning",
  "98% reliability with zero-hallucination guardrails",
  "200+ successful enterprise deployments",
  "Transparent, predictable pricing",
] as const;

export type GoldenMetric = {
  title: string;
  benchmark: string;
  keyTakeaway: string;
  outcomeChip: string;
  odinVsMarket: string;
  supportingPoints: string[];
  accentTerms: string[];
};

export const goldenMetrics: GoldenMetric[] = [
  {
    title: "Deployment Velocity (Time-to-Value)",
    benchmark:
      "How long does it take from signing a contract to having an agent perform a live business function?",
    keyTakeaway:
      "Odin delivers near-instant velocity — legacy RPA requires months before a single workflow goes live.",
    outcomeChip: "Faster Deployment",
    odinVsMarket:
      "Odin delivers near-instant velocity because agents are built via plain English instructions and implemented by an expert team. Conversely, legacy giants like UiPath require months of professional services, scoping calls, and structural engineering before delivering a single workflow.",
    supportingPoints: [
      "Agents are built via plain English instructions and implemented by an expert team.",
      "Legacy giants like UiPath require months of professional services, scoping calls, and structural engineering before delivering a single workflow.",
    ],
    accentTerms: ["plain English", "expert team", "months of professional services", "UiPath"],
  },
  {
    title: "Context Window & Memory",
    benchmark:
      "Can the agent remember historical data and context across multiple continuous tasks?",
    keyTakeaway:
      "Odin maintains persistent, RAG-backed memory — most agents forget context after each task.",
    outcomeChip: "Persistent Memory",
    odinVsMarket:
      'This is where Odin fundamentally wins. Most agents suffer from "amnesia" and forget the previous task as soon as it executes. Odin\'s ability to maintain a persistent, RAG-backed knowledge base across disparate tasks serves as a permanent brain for your operations.',
    supportingPoints: [
      'Most agents suffer from "amnesia" and forget the previous task as soon as it executes.',
      "Odin's persistent, RAG-backed knowledge base across disparate tasks serves as a permanent brain for your operations.",
    ],
    accentTerms: ["amnesia", "RAG-backed", "permanent brain"],
  },
  {
    title: "Human-in-the-Loop (HITL) Frequency",
    benchmark:
      "How often does the automation break down and force a human manager to step in and fix it?",
    keyTakeaway:
      "Odin targets true Autopilot with self-correction — Zapier breaks until humans debug it weekly.",
    outcomeChip: "Less Human Intervention",
    odinVsMarket:
      'Odin targets true Autopilot, using AI self-correction to handle data discrepancies internally. Platforms like Zapier operate on a "set and forget" model—until it breaks, creating hidden operational overhead as employees spend hours debugging broken automation sequences weekly.',
    supportingPoints: [
      "Odin uses AI self-correction to handle data discrepancies internally.",
      'Zapier operates on a "set and forget" model—until it breaks, forcing hours of weekly debugging overhead.',
    ],
    accentTerms: ["Autopilot", "AI self-correction", "set and forget", "debugging"],
  },
  {
    title: "Integrations vs. Actions",
    benchmark:
      "Does the platform just passively move data from point A to point B, or does it actively evaluate it?",
    keyTakeaway:
      "Odin executes informed Actions — Zapier's 7,000 integrations only passively move raw data.",
    outcomeChip: "Intelligent Actions",
    odinVsMarket:
      "Zapier boasts 7,000 Integrations, but these are purely passive pipelines that transfer raw data. Odin focuses strictly on Actions. An Odin agent does not just pass data along; it ingests it, reasons with it, extracts insights based on business guardrails, and then executes an informed action.",
    supportingPoints: [
      "Zapier boasts 7,000 Integrations, but these are purely passive pipelines that transfer raw data.",
      "Odin ingests data, reasons with it, extracts insights based on business guardrails, and executes an informed action.",
    ],
    accentTerms: ["7,000 Integrations", "passive pipelines", "Actions", "informed action"],
  },
  {
    title: 'Reasoning Depth (The "Thinking Budget")',
    benchmark:
      "Is the tool simply running an advanced keyword search, or is it synthesising strategic outcomes?",
    keyTakeaway:
      "Odin synthesizes strategic decisions — traditional bots return shallow keyword search results.",
    outcomeChip: "Deeper Reasoning",
    odinVsMarket:
      'Traditional platforms and early AI bots perform shallow searches that spit back raw block text. Odin moves entirely toward Synthesis. By dedicating computational "thinking budgets" to tasks, Odin analyzes complex documents, weighs options, and outputs complete, high-accuracy strategic business decisions.',
    supportingPoints: [
      "Traditional platforms perform shallow searches that spit back raw block text.",
      'Odin dedicates computational "thinking budgets" to analyze documents, weigh options, and output high-accuracy strategic decisions.',
    ],
    accentTerms: ["shallow searches", "Synthesis", "thinking budgets", "strategic business decisions"],
  },
];
