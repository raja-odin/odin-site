import type { AlternativePageContent } from "./types";

export const zapierAlternative: AlternativePageContent = {
  slug: "zapier",
  meta: {
    title: "Zapier Alternative - Odin AI | Beyond If-This-Then-That Automation",
    description:
      "Zapier connects your data, but it can't reason with it. Odin AI combines custom knowledge bases, plain-English agent creation, and full autopilot capabilities into a single, predictable platform.",
  },
  hero: {
    badge: "Zapier Alternative",
    title: 'Move Past Fragile "If-This-Then-That" Links. ',
    titleHighlight: "Build Autonomous Business Brains.",
    description:
      "Zapier connects your data, but it can't reason with it. Odin AI combines custom knowledge bases, plain-English agent creation, and full autopilot capabilities into a single, predictable platform.",
    primaryCta: "Build Your First Agent",
    primaryCtaHref: "#cta",
  },
  comparison: {
    label: "The Total Cost of Reality",
    title: 'The Hidden Cost of "No-Code" Self-Service.',
    competitor: {
      title: "The Zapier Way (The Variable Lease)",
      reality:
        "Charged per task. A single AI workflow with multiple steps explodes your bill overnight.",
      friction:
        '"Self-service" means your internal teams waste hours building, testing, and troubleshooting complex logic trees. Stateless. It forgets the data the second the workflow ends.',
      tcoLabel: "First-Year TCO",
      tcoValue: "$40,000+",
      tcoNote: "Real first-year enterprise cost",
    },
    odin: {
      title: "The Odin Way (The Managed Asset)",
      reality:
        "Flat $15,000 for 2 AI Employees. Unlimited execution, predictable budgeting.",
      friction:
        "Built with plain English instructions, backed by an expert deployment team that handles the setup for you. Persistent deep knowledge integration (PDFs, JSON, Databases) that grows with your business.",
      tcoLabel: "First-Year TCO",
      tcoValue: "$15,000",
      badge: "Recommended",
      successNote: "98% POC-to-Account Success",
    },
    secondaryCta: "Build Your First Agent",
    secondaryCtaHref: "#cta",
  },
  proof: {
    label: "The Proof",
    title: "Enterprise AI That Actually Ships.",
    description:
      "Most enterprise AI projects stall because general LLMs make things up. Odin features built-in, deep RAG ingestion guardrails designed for high-accuracy business data. We don't just hand you software; our expert strategic team consults on your project to ensure a perfect deployment.",
    stats: [
      { value: "200+", label: "Deployments" },
      { value: "98%", label: "PoC to Account Success" },
      { value: "0", label: "Hallucinations" },
    ],
    bullets: [
      "Built-in RAG ingestion guardrails",
      "Expert strategic team for every project",
      "Flat, predictable pricing per workflow",
      "Production-ready in weeks, not months",
    ],
  },
  cta: {
    label: "Ready to switch?",
    title: "Stop paying for complexity. ",
    titleHighlight: "Start deploying results.",
    description:
      "Book a 10-minute strategy call and let our team identify your highest-ROI automation project. No sales pitch — just a roadmap.",
    button: "Build Your First Agent",
    buttonHref: "#",
  },
};
