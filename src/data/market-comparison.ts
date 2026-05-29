/**
 * Sourced from: Odin AI_ Market Comparison benchmarking.xlsx
 * Update this module when the spreadsheet changes.
 */

export const competitors = ["Odin AI", "Zapier / n8n", "UiPath / Workato", "Anthropic / Copilot"] as const;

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
        "Agentic (Goal-based): You provide the data + goal; Odin reasons.",
      "Zapier / n8n":
        "Workflow (Node-based): Line-by-line automation paths.",
      "UiPath / Workato":
        "Orchestrated RPA: Legacy system automation and deep infrastructure.",
      "Anthropic / Copilot":
        "Assistive Chat: General productivity sidekick.",
    },
  },
  {
    feature: "Success & Reliability",
    cells: {
      "Odin AI":
        'Zero-Hallucination Guardrails: Focused on high-accuracy business data with 98% reliability.',
      "Zapier / n8n":
        "Variable: Only as good as the API connection; fails if data format shifts.",
      "UiPath / Workato":
        'High (Deterministic): Reliable for repetitive tasks, but "dumb" when encountering new data.',
      "Anthropic / Copilot":
        "Medium: High risk of hallucination without deep, custom RAG tuning.",
    },
  },
  {
    feature: "Professional Services",
    cells: {
      "Odin AI":
        "Expert Strategic Team: 200+ deployments; 98% POC-to-Account success. Direct consultation on project selection.",
      "Zapier / n8n":
        "Self-Service / Community: You are on your own or must hire a 3rd party agency.",
      "UiPath / Workato":
        "Heavy Services: Massive implementation costs; relies on global system integrators (GSIs).",
      "Anthropic / Copilot":
        'None: Purely "bring your own strategy" via help docs and forums.',
    },
  },
  {
    feature: "Autopilot Capability",
    cells: {
      "Odin AI":
        "Plain English Creation: Build complex agents using natural language instructions. No logic-tree mapping.",
      "Zapier / n8n":
        'Rigid Logic: Requires mapping every "if/then" step. Not truly "autonomous."',
      "UiPath / Workato":
        'Hyper-Structured: Requires developers to map "recording" or "scripts" for bots.',
      "Anthropic / Copilot":
        "Prompt-Dependent: Needs a human to guide the chat for every new task.",
    },
  },
  {
    feature: "Pricing per Workflow",
    cells: {
      "Odin AI":
        "Flat $5,000 / workflow: Predictable, high-value enterprise pricing.",
      "Zapier / n8n":
        "Usage-based: Ranges from $20/mo to $1k/mo depending on task volume.",
      "UiPath / Workato":
        "$25k - $100k+: High entry barrier; includes seat, bot, and orchestrator fees.",
      "Anthropic / Copilot":
        'Seat-based: $20–$30 per user/mo; usage limits apply on complex "reasoning."',
    },
  },
];

export const goldenMetricsTitle = '"Golden Metrics" for Agentic AI:';

/** Verbatim narrative blocks from the workbook (`: *` separates heading from body). */
export const goldenMetricBlocks: string[] = [
  "Deployment Velocity (Time-to-Value): * Odin: Near-instant.\n\nUiPath: Months of professional services.",
  'Context Window & Memory: * This is where Odin wins. Most agents "forget" the previous task. Odin’s ability to maintain a persistent knowledge base (RAG) is a key differentiator.',
  'Human-in-the-Loop (HITL) Frequency: * Measure how often the agent needs to ask for help. Odin aims for "Autopilot," whereas Zapier is "Set and forget" (until it breaks).',
  "Integrations vs. Actions: * Zapier has 7,000 Integrations (passive). Odin focuses on Actions (active)—not just moving data, but analyzing it first.",
  'Reasoning Depth (The "Thinking Budget"): * Does the tool just "Search" or does it "Synthesize"? Odin moves toward synthesis.',
];

export const competitiveSummaryTitle = "Competitive Analysis Summary";

export const competitiveSummary: string[] = [
  "Odin vs. Zapier: Zapier is the hands (moves data). Odin is the brain (decides what to do with the data).",
  "Odin vs. UiPath: UiPath is for legacy systems (SAP, Oracle) and complex compliance. Odin is for modern, data-heavy research and automated business intelligence.",
  "Odin vs. Copilot: Copilot is for writing an email faster. Odin is for building a specialized AI agent that manages your email inbox based on a 200-page training manual.",
];
