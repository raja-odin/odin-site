export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "bullets"; items: string[] }
  | { type: "related"; text: string; href?: string };

export type FaqItem = {
  question: string;
  answer: ContentBlock[];
  category: string;
};

export type AutomationTier = {
  tier: number;
  shortTitle: string;
  subtitle: string;
  tagline: string;
  bestFor: string;
  definition: string;
  bullets: { label: string; value: string }[];
  exampleTitle: string;
  example: string;
  valueDelivered: string;
  closing?: string;
};

export type CaseStudy = {
  tier: number;
  title: string;
  beforeLabel: string;
  afterLabel: string;
  scenario: string;
  outcome: string;
};

export const faqNewContent = {
  meta: {
    title: "Odin AI — Enterprise Automation Platform",
    description:
      "Everything you need to know about deploying AI agents for enterprise automation — architecture, security, pricing, and the three-tier automation framework.",
  },

  hero: {
    badge: "Enterprise Automation",
    headline: "Autonomous AI Agents for Enterprise Business Process Automation",
    subheadline:
      "Everything you need to know about deploying AI agents for enterprise automation",
    blocks: [
      {
        type: "paragraph" as const,
        text: "AI business process automation uses intelligent software agents to execute complex workflows autonomously — without human intervention at each step. Unlike traditional rule-based tools, AI agents interpret goals, make decisions, and adapt in real time.",
      },
      {
        type: "paragraph" as const,
        text: 'Traditional workflow automation platforms like Zapier or n8n rely on rigid, deterministic, node-based systems where a human must manually map out every "if-this-then-that" logic path. Any exception breaks the workflow.',
      },
      {
        type: "paragraph" as const,
        text: "Odin AI takes a fundamentally different approach. Users define a goal and provide the relevant data — Odin's AI agents use advanced reasoning to determine the execution path dynamically.",
      },
      {
        type: "paragraph" as const,
        text: "According to McKinsey (2023), 60–70% of employee time is spent on tasks that AI can now automate. Odin AI is built to capture that opportunity at the enterprise level.",
      },
      {
        type: "quote" as const,
        text: "The shift from rule-based automation to goal-based AI agents is the single most important operational change available to enterprise teams in 2024.",
        attribution: "— Odin AI Editorial Team",
      },
    ],
    primaryCta: "Book a Demo",
    primaryCtaHref: "#cta",
    secondaryCta: "Explore the framework",
    secondaryCtaHref: "#maturity-framework",
  },

  automationGap: {
    label: "The Automation Gap",
    title: "Why Traditional Automation Breaks at Enterprise Scale",
    description:
      "Enterprise teams need more than rigid workflows or conversational assistants — they need autonomous systems that execute end-to-end.",
    columns: [
      {
        title: "Traditional Automation",
        subtitle: "Zapier · n8n · Rule-based RPA",
        items: [
          'Rigid, deterministic, node-based systems where a human must manually map out every "if-this-then-that" logic path.',
          "Any exception breaks the workflow.",
          "Months of development, IT resources, and ongoing maintenance.",
          "Weeks–months implementation with hidden internal build & maintenance labor costs.",
        ],
      },
      {
        title: "AI Assistants",
        subtitle: "ChatGPT · Microsoft Copilot",
        items: [
          "Conversational AI assistants — they respond to prompts.",
          "Answers questions but does not execute multi-step workflows.",
          "Limited / risky use of your private business data.",
          "Does not operate autonomously 24/7. No goal-based reasoning. No no-code deployment.",
        ],
      },
      {
        title: "Odin AI",
        subtitle: "Autonomous Agent Platform",
        highlight: true,
        items: [
          "Users define a goal and provide the relevant data — Odin's AI agents use advanced reasoning to determine the execution path dynamically.",
          "Executes multi-step workflows and integrates with ERP / CRM / HRMS — natively.",
          "Operates autonomously 24/7 with your private business data — RAG-secured.",
          "Fully no-code AI agent builder with goal-based reasoning.",
        ],
      },
    ],
    comparisonNote:
      "Copilot is an assistant that helps individuals work faster. Odin AI is an infrastructure layer that replaces entire operational workflows — the difference between a faster employee and an autonomous system that runs your processes end-to-end.",
  },

  howItWorks: {
    label: "How Odin Works",
    title: "From Goals to Validated Outcomes",
    description:
      "Odin anchors every decision to your verified business data, reasons over context, executes dynamically, and validates before completion.",
    steps: [
      {
        step: "Goal",
        title: "Define the outcome",
        body: "Users define a goal and provide the relevant data — Odin's AI agents use advanced reasoning to determine the execution path dynamically.",
      },
      {
        step: "Context",
        title: "Ground in your data",
        body: "Odin AI features a built-in knowledge layer with RAG-backed memory across tasks. The platform securely ingests PDFs, JSON files, URLs, databases, and internal wikis and maintains persistent corporate memory across all agent sessions.",
      },
      {
        step: "Reasoning",
        title: "Dynamic execution paths",
        body: "Instead of programming static paths, users deploy an AI agents platform where they provide the data and the ultimate goal, allowing the AI to use advanced reasoning to execute complex workflows dynamically.",
      },
      {
        step: "Execution",
        title: "Autonomous action",
        body: "Odin AI is an autonomous agent platform — it takes actions, executes multi-step workflows, and integrates with your enterprise systems without human input at every step.",
      },
      {
        step: "Validation",
        title: "Guardrailed precision",
        body: "Odin AI prevents hallucinations by anchoring every AI decision to your verified business data through proprietary guardrails — not general internet knowledge — achieving a 98% reliability target in production.",
      },
    ],
  },

  trustLayer: {
    label: "Enterprise Trust Layer",
    title: "Built for High-Stakes Operations",
    intro:
      "Odin AI prevents hallucinations by anchoring every AI decision to your verified business data through proprietary guardrails — not general internet knowledge — achieving a 98% reliability target in production.",
    context: [
      "Most enterprise AI automation projects fail because foundational models hallucinate: they confidently generate plausible-sounding but incorrect outputs. Gartner reports that 30% of AI pilot failures are caused by hallucination in production environments (Gartner, 2024).",
      "Odin AI solves this by embedding business-data accuracy guardrails directly into its core engine. These guardrails:",
    ],
    cards: [
      {
        title: "Verified business data only",
        body: "Restrict the AI to only your ingested, verified organizational data",
      },
      {
        title: "Confidence thresholds",
        body: "Flag responses that fall outside confidence thresholds",
      },
      {
        title: "Audit trails",
        body: "Maintain audit trails for every agent decision — critical for regulated industries",
      },
    ],
    closing:
      "The result is the precision required for high-stakes operations like customer support automation, financial document analysis, and compliance workflows — where a hallucination is not just inconvenient, it is a liability.",
  },

  memoryLayer: {
    label: "Enterprise Memory Layer",
    title: "RAG-Backed Knowledge Across Every Workflow",
    intro:
      "RAG (Retrieval-Augmented Generation) is an AI architecture that grounds every response in your actual business documents — making it dramatically more accurate and relevant than a standard LLM operating from general training data alone.",
    context: [
      "Standard conversational AI platforms are stateless: they suffer from memory loss the moment a session ends and know nothing about your specific organization. This makes them unreliable for real business operations.",
      "Odin AI features a built-in knowledge layer with RAG-backed memory across tasks. This means the platform:",
    ],
    bullets: [
      "Securely ingests PDFs, JSON files, URLs, databases, and internal wikis",
      "Maintains persistent corporate memory across all agent sessions",
      "Retrieves only the most contextually relevant information at query time — reducing noise and increasing precision",
    ],
    stat:
      "IDC found that enterprises lose $12.9 million annually to poor knowledge management (IDC, 2023). Odin AI's RAG architecture directly addresses this by turning your static documents into a live, queryable intelligence layer that powers every automated workflow.",
    flow: [
      { label: "Data Sources", detail: "PDFs · JSON · URLs · Databases · Wikis" },
      { label: "Memory Layer", detail: "RAG-backed persistent corporate memory" },
      { label: "AI Agents", detail: "Contextually grounded reasoning" },
      { label: "Actions", detail: "Workflow execution across your stack" },
    ],
  },

  noCodeBuilder: {
    label: "No-Code Agent Builder",
    title: "Deploy Production-Ready Agents Without Engineering",
    intro:
      "Yes — Odin AI is a fully no-code AI agent builder. Non-technical business teams can deploy production-ready agents using plain English instructions, with zero software development required.",
    steps: [
      {
        number: 1,
        title: "Define the role",
        body: 'Define the agent\'s role in natural language (e.g., "Handle tier-1 customer support queries using our product knowledge base")',
      },
      {
        number: 2,
        title: "Connect data sources",
        body: "Point it to your data sources (documents, URLs, databases, CRM)",
      },
      {
        number: 3,
        title: "Set goal and guardrails",
        body: "Set the goal and guardrails",
      },
      {
        number: 4,
        title: "Deploy",
        body: "Deploy — Odin handles all backend orchestration automatically via its Autopilot capability",
      },
    ],
    closing:
      "This matters because the traditional approach to automation required months of development, IT resources, and ongoing maintenance. Odin AI removes that dependency entirely, putting automation directly in the hands of operations, customer success, and HR teams.",
    related: "Start building for free → Sign Up",
  },

  orchestration: {
    label: "Multi-Agent Orchestration",
    title: "The Connective Tissue Across Your Entire Stack",
    intro:
      "Multi-agent orchestration is the coordination of multiple specialized AI agents working in parallel or sequence to complete complex, multi-step workflows that a single agent could not handle alone.",
    context: [
      "Most AI platforms operate within walled gardens — Microsoft Copilot locks you into the Microsoft ecosystem; Anthropic's tools are optimized for single-turn interactions. Neither is designed for cross-system enterprise orchestration.",
      "Odin AI is ecosystem-agnostic by design. A single orchestrated workflow can simultaneously:",
    ],
    integrations: [
      "Read and synthesize data from a Google Doc or SharePoint",
      "Query your internal CRM (Salesforce, HubSpot)",
      "Update records in your ERP system",
      "Trigger notifications in Slack or email",
      "Log outputs to your data warehouse",
    ],
    closing:
      "This cross-platform capability is why enterprises choose Odin AI over point solutions — it operates as the connective tissue across your entire technology stack, not just another isolated tool.",
  },

  maturityIntro: {
    label: "Automation Maturity Framework",
    title: "Types of Business Processes Odin AI Automates",
    subtitle: "The Three-Tier Automation Framework",
    tiersOverview: [
      "Tier 1: Focused Processes — Static and Rules-Based → Efficiency and Accuracy",
      "Tier 2: Strategic Processes — Orchestrated and System-Based → Velocity Engine",
      "Tier 3: Bespoke Processes — Cognitive and Outcome-Based → Revenue Growth",
    ],
    bridge: [
      'The questions above explain how Odin AI works. The natural next question every enterprise team asks is: which of our processes should we automate first — and how complex can these automations get?',
      "This matters more than most teams realise. Automating the wrong process first is the single most common reason enterprise automation initiatives stall: the project is too complex, ROI takes too long to materialise, and momentum dies. Odin AI's strategic team has guided 200+ deployments, and the pattern is consistent — teams that follow a tiered approach prove ROI in weeks, not quarters.",
      "Odin AI organises every business workflow into three tiers based on Cognitive Depth and Integration Complexity. Each tier builds on the last, giving your team a structured roadmap from quick wins to full-scale autonomous operations.",
      "Most enterprises start at Tier 1, prove ROI within 30 days, and expand to Tier 2 and Tier 3 within the same quarter. Odin AI's strategic team helps you identify the right entry point for your specific operational context and builds upward from there.",
    ],
  },

  tiers: [
    {
      tier: 1,
      shortTitle: "Focused Processes",
      subtitle: "Static and Rules-Based → Efficiency and Accuracy",
      tagline: "Tier 1: Focused Business Processes",
      bestFor: "High-volume, repetitive tasks with clear rules and a single data source.",
      definition:
        "A linear Task-Bot that automates a single, high-volume administrative bottleneck following a fixed, static set of rules. Think of it as a highly efficient Digital Clerk — fast, accurate, and tireless.",
      bullets: [
        { label: "Complexity", value: "Low — static, rules-based logic" },
        { label: "Data sources", value: "Single source (one database, one document type, one system)" },
        { label: "Decision-making", value: "Binary — Pass/Fail, Yes/No, Approve/Reject" },
        { label: "Time to deploy", value: "1–3 days" },
      ],
      exampleTitle: "Real-world example — Automated Customer ID Verification:",
      example:
        'A customer uploads a passport or driver\'s license during onboarding. The Odin agent performs instant OCR extraction, cross-references the fields against a validation database, and automatically flags the profile as "Pass" or "Fail" — with zero human review required for standard cases.',
      valueDelivered:
        "Value delivered: Eliminates manual document review, reduces human error to near-zero, and provides instant feedback to new users. Enterprises running this workflow report saving 8–10 hours of manual processing per 100 onboarding events.",
      closing:
        "This is the entry point for most Odin AI deployments — fast to launch, immediately measurable ROI.",
    },
    {
      tier: 2,
      shortTitle: "Strategic Processes",
      subtitle: "Orchestrated and System-Based → Velocity Engine",
      tagline: "Tier 2: Strategic Business Processes",
      bestFor: "Multi-system workflows with exceptions, approvals, and cross-departmental handoffs.",
      definition:
        "A non-linear Decision-Agent that autonomously orchestrates multiple tasks, manages exceptions, and establishes bidirectional communication with enterprise systems (ERP, HRMS, CRM). Think of it as a Digital Supervisor capable of managing an entire department's operational flow.",
      bullets: [
        { label: "Complexity", value: "Medium to high — orchestrated, system-based logic with dynamic branching" },
        { label: "Data sources", value: "Multiple — bidirectional API connections with 2+ enterprise systems" },
        { label: "Decision-making", value: "Conditional — handles exceptions, escalations, and multi-party approvals" },
        { label: "Time to deploy", value: "3–7 days" },
      ],
      exampleTitle: "Real-world example — End-to-End Employee Onboarding:",
      example:
        'The agent collects new hire documentation and validates each file. If a document is blurry or incomplete, it autonomously contacts the recruit to request a clean re-upload — no human chasing required. It then checks for duplicates in the HRMS, creates a synchronised employee profile in the ERP, and triggers a "Ready for Training" notification to the hiring manager.',
      valueDelivered:
        "Value delivered: Shrinks standard onboarding from 3–5 days of manual coordination to under 2 hours. Eliminates inter-departmental waiting time — the number one source of operational lead-time in people-intensive processes. Customers report saving 8–10 hours per new hire cohort with this workflow alone.",
      closing:
        'This is where Odin AI delivers its "Velocity Engine" proposition — operational speed that compounds across every department.',
    },
    {
      tier: 3,
      shortTitle: "Bespoke Processes",
      subtitle: "Cognitive and Outcome-Based → Revenue Growth",
      tagline: "Tier 3: Bespoke Business Processes",
      bestFor: "Revenue-generating workflows requiring natural language, specialised logic, and real-time data.",
      definition:
        "An advanced Multi-Agent System powered by custom-trained operational logic, specialised external connectors, and real-time NLP capabilities. Think of it as a Digital Subject Matter Expert — engineered not just to save costs, but to directly grow revenue.",
      bullets: [
        { label: "Complexity", value: "Extreme — cognitive, outcome-based logic with NLP and live data integration" },
        { label: "Data sources", value: "Multiple live feeds — real-time inventory, pricing catalogs, order history, CRM" },
        { label: "Decision-making", value: "Proactive — makes contextual recommendations, not just reactive responses" },
        { label: "Time to deploy", value: "5–14 days (due to custom logic configuration)" },
      ],
      exampleTitle: "Real-world example — Global Channel Ordering Agent:",
      example:
        'The agent initiates an outbound chat with a regional distributor in their preferred language. It understands the distributor\'s operational intent, references historical order patterns, and synthesises a smart recommendation: "You usually order Product X, but Product Y is currently on promotion and your inventory is running low — shall I add it to the order?" Upon verbal agreement, the agent pushes the finalised order directly into the supply chain ERP.',
      valueDelivered:
        "Value delivered: An autonomous ordering agent can simultaneously engage five times more B2B clients than a human sales representative — at any hour, in any language. This moves automation from cost reduction into active revenue generation and market expansion.",
      closing:
        "This is the growth ceiling of what AI automation can do — and where Odin AI's multi-agent architecture has no direct competitor.",
    },
  ] satisfies AutomationTier[],

  selectionMatrix: {
    label: "Automation Tier Selection Matrix",
    title: "Identify Which Tier Fits Each Process on Your Roadmap",
    headers: [
      "",
      "Tier 1: Focused",
      "Tier 2: Strategic",
      "Tier 3: Bespoke",
    ],
    rows: [
      { label: "Complexity", values: ["Low", "Medium–High", "Extreme"] },
      { label: "Logic Type", values: ["Static / Rules-based", "Orchestrated / System-based", "Cognitive / Outcome-based"] },
      { label: "Data Sources", values: ["Single", "Multiple (bidirectional)", "Multiple (live, real-time)"] },
      { label: "Handles Exceptions?", values: ["No", "Yes", "Yes (proactively)"] },
      { label: "NLP Required?", values: ["No", "No", "Yes"] },
      { label: "Primary Value", values: ["Efficiency and accuracy", "Velocity and throughput", "Revenue growth and scale"] },
      { label: "Deployment Time", values: ["1–3 days", "3–7 days", "5–14 days"] },
      { label: "Best Entry Point?", values: ["Start here", "Step 2", "Step 3"] },
    ],
  },

  caseStudies: [
    {
      tier: 1,
      title: "Automated Customer ID Verification",
      beforeLabel: "Manual review",
      afterLabel: "Autonomous verification",
      scenario:
        'A customer uploads a passport or driver\'s license during onboarding. The Odin agent performs instant OCR extraction, cross-references the fields against a validation database, and automatically flags the profile as "Pass" or "Fail" — with zero human review required for standard cases.',
      outcome:
        "Eliminates manual document review, reduces human error to near-zero, and provides instant feedback to new users. Enterprises running this workflow report saving 8–10 hours of manual processing per 100 onboarding events.",
    },
    {
      tier: 2,
      title: "End-to-End Employee Onboarding",
      beforeLabel: "3–5 days coordination",
      afterLabel: "Under 2 hours",
      scenario:
        'The agent collects new hire documentation and validates each file. If a document is blurry or incomplete, it autonomously contacts the recruit to request a clean re-upload — no human chasing required. It then checks for duplicates in the HRMS, creates a synchronised employee profile in the ERP, and triggers a "Ready for Training" notification to the hiring manager.',
      outcome:
        "Shrinks standard onboarding from 3–5 days of manual coordination to under 2 hours. Eliminates inter-departmental waiting time. Customers report saving 8–10 hours per new hire cohort with this workflow alone.",
    },
    {
      tier: 3,
      title: "Global Channel Ordering Agent",
      beforeLabel: "Human sales rep capacity",
      afterLabel: "5× client engagement",
      scenario:
        'The agent initiates an outbound chat with a regional distributor in their preferred language. It understands operational intent, references historical order patterns, and synthesises smart recommendations. Upon agreement, the agent pushes the finalised order directly into the supply chain ERP.',
      outcome:
        "An autonomous ordering agent can simultaneously engage five times more B2B clients than a human sales representative — at any hour, in any language. Active revenue generation and market expansion.",
    },
  ] satisfies CaseStudy[],

  legacyComparison: {
    label: "Why Teams Replace Legacy Automation",
    title: "The Honest Total Cost of Ownership Comparison",
    intro:
      "Odin AI is priced at a flat $15,000 for 2 AI Employees — compared to $80,000–$400,000+ in Year 1 costs for legacy RPA platforms when factoring in licenses, implementation, bot fees, and system integrator costs.",
    table: {
      headers: ["Platform", "Year 1 Cost Estimate", "Implementation Time", "Internal Resource Required"],
      rows: [
        {
          platform: "Odin AI",
          cost: "$15,000 (all-in)",
          time: "1–7 days",
          resources: "None — strategic team included",
          highlight: true,
        },
        {
          platform: "UiPath / Automation Anywhere",
          cost: "$150,000–$400,000+",
          time: "3–6 months",
          resources: "Dedicated RPA dev team",
        },
        {
          platform: "Zapier / n8n (self-serve)",
          cost: "$40,000+ (hidden labor costs)",
          time: "Weeks–months",
          resources: "Internal build & maintenance",
        },
      ],
    },
    notes: [
      "While legacy intelligent automation giants like UiPath or Workato require months of costly professional services to implement a single bot: process mapping, custom scripting, UAT cycles, change management. Forrester found that 60% of legacy RPA implementations miss their original ROI targets, largely due to implementation drag (Forrester, 2023).",
      "Forrester's Total Economic Impact studies on legacy RPA consistently show that bot licensing is only 20–30% of the real cost — the majority comes from implementation services, ongoing maintenance, and internal developer time.",
      "Odin AI's flat pricing includes the platform, the AI models, the guardrails, and full strategic deployment support. No hidden fees, no per-task overages, no surprise integrator invoices.",
    ],
    copilotTable: {
      title: "How is Odin AI different from ChatGPT or Microsoft Copilot?",
      intro:
        "ChatGPT and Microsoft Copilot are conversational AI assistants — they respond to prompts. Odin AI is an autonomous agent platform — it takes actions, executes multi-step workflows, and integrates with your enterprise systems without human input at every step.",
      headers: ["Capability", "ChatGPT / Copilot", "Odin AI"],
      rows: [
        { capability: "Answers questions", chatgpt: "Yes", odin: "Yes" },
        { capability: "Executes multi-step workflows", chatgpt: "No", odin: "Yes" },
        { capability: "Integrates with ERP / CRM / HRMS", chatgpt: "Limited", odin: "Yes — Native" },
        { capability: "Operates autonomously 24/7", chatgpt: "No", odin: "Yes" },
        { capability: "Uses your private business data", chatgpt: "Limited / risky", odin: "Yes — RAG-secured" },
        { capability: "No-code deployment", chatgpt: "No", odin: "Yes" },
        { capability: "Goal-based reasoning", chatgpt: "No", odin: "Yes" },
      ],
    },
  },

  security: {
    label: "Enterprise Security",
    title: "Built for Regulated Industries",
    intro:
      "Yes. Odin AI is built with enterprise-grade data security at its core — your proprietary data never trains Odin's underlying models and never leaves your organizational boundaries.",
    cards: [
      {
        title: "End-to-end encryption",
        body: "All data encrypted in transit (TLS 1.2+) and at rest (AES-256)",
      },
      {
        title: "Role-based access controls (RBAC)",
        body: "Granular permissions by user, team, and data source",
      },
      {
        title: "Data isolation",
        body: "Your ingested documents and workflow data are strictly siloed; no cross-tenant data access",
      },
      {
        title: "No training on your data",
        body: "Unlike public LLMs, Odin AI does not use your proprietary information to improve its models",
      },
      {
        title: "Audit trails",
        body: "Every agent decision is logged for compliance and review",
      },
    ],
    closing:
      "This architecture is purpose-built for regulated industries including financial services, healthcare, and legal — where data sovereignty is non-negotiable.",
  },

  deployment: {
    label: "Deployment Journey",
    title: "Go Live in Days, Not Quarters",
    intro:
      "Odin AI deployments go live in 1–7 days — compared to 3–6 months for legacy RPA platforms like UiPath or Workato.",
    timeline: [
      {
        phase: "Discovery",
        title: "Highest-ROI opportunities first",
        body: "Every deployment is guided by Odin's strategic team, who identify the highest-ROI automation opportunities first",
      },
      {
        phase: "Configuration",
        title: "No custom scripting required",
        body: "No custom scripting or developer resources required. Pre-built connectors for 200+ enterprise tools",
      },
      {
        phase: "Deployment",
        title: "Production-ready agents",
        body: "98% POC-to-account success rate across 200+ enterprise deployments",
      },
      {
        phase: "ROI",
        title: "Capture value in days",
        body: "The result: your team is capturing ROI in days, not quarters.",
      },
    ],
    context:
      "The speed difference is structural. Legacy intelligent automation giants require months of costly professional services to implement a single bot: process mapping, custom scripting, UAT cycles, change management.",
  },

  pricing: {
    label: "Enterprise Pricing",
    title: "Predictable, All-In Pricing",
    headline: "Odin AI is priced at a flat $15,000 for 2 AI Employees",
    subheadline:
      "Compared to $80,000–$400,000+ in Year 1 costs for legacy RPA platforms when factoring in licenses, implementation, bot fees, and system integrator costs.",
    includes:
      "Odin AI's flat pricing includes the platform, the AI models, the guardrails, and full strategic deployment support. No hidden fees, no per-task overages, no surprise integrator invoices.",
    related: "See full pricing breakdown → Pricing",
  },

  faq: {
    label: "Frequently Asked Questions",
    title: "Everything You Need to Know",
    description: "Search or browse by category. All answers preserved from our enterprise FAQ.",
    categories: [
      "Core Architecture & AI Automation Capabilities",
      "Platform Setup & Multi-Agent Orchestration",
      "Deployment Strategy & Enterprise Pricing",
      "Competitive Comparison",
    ],
    items: [
      {
        category: "Core Architecture & AI Automation Capabilities",
        question: "What is AI business process automation and how does it work?",
        answer: [
          { type: "paragraph", text: "AI business process automation uses intelligent software agents to execute complex workflows autonomously — without human intervention at each step. Unlike traditional rule-based tools, AI agents interpret goals, make decisions, and adapt in real time." },
          { type: "paragraph", text: 'Traditional workflow automation platforms like Zapier or n8n rely on rigid, deterministic, node-based systems where a human must manually map out every "if-this-then-that" logic path. Any exception breaks the workflow.' },
          { type: "paragraph", text: "Odin AI takes a fundamentally different approach. Users define a goal and provide the relevant data — Odin's AI agents use advanced reasoning to determine the execution path dynamically." },
          { type: "paragraph", text: "According to McKinsey (2023), 60–70% of employee time is spent on tasks that AI can now automate. Odin AI is built to capture that opportunity at the enterprise level." },
          { type: "quote", text: "The shift from rule-based automation to goal-based AI agents is the single most important operational change available to enterprise teams in 2024.", attribution: "— Odin AI Editorial Team" },
          { type: "related", text: "Related: See Odin AI in action → Book a Demo" },
        ],
      },
      {
        category: "Core Architecture & AI Automation Capabilities",
        question: "How do AI agents avoid hallucinations in enterprise workflows?",
        answer: [
          { type: "paragraph", text: "Odin AI prevents hallucinations by anchoring every AI decision to your verified business data through proprietary guardrails — not general internet knowledge — achieving a 98% reliability target in production." },
          { type: "paragraph", text: "Most enterprise AI automation projects fail because foundational models hallucinate: they confidently generate plausible-sounding but incorrect outputs. Gartner reports that 30% of AI pilot failures are caused by hallucination in production environments (Gartner, 2024)." },
          { type: "paragraph", text: "Odin AI solves this by embedding business-data accuracy guardrails directly into its core engine. These guardrails:" },
          { type: "bullets", items: ["Restrict the AI to only your ingested, verified organizational data", "Flag responses that fall outside confidence thresholds", "Maintain audit trails for every agent decision — critical for regulated industries"] },
          { type: "paragraph", text: "The result is the precision required for high-stakes operations like customer support automation, financial document analysis, and compliance workflows — where a hallucination is not just inconvenient, it is a liability." },
        ],
      },
      {
        category: "Core Architecture & AI Automation Capabilities",
        question: "What is RAG-based AI and why does it matter for enterprise knowledge management?",
        answer: [
          { type: "paragraph", text: "RAG (Retrieval-Augmented Generation) is an AI architecture that grounds every response in your actual business documents — making it dramatically more accurate and relevant than a standard LLM operating from general training data alone." },
          { type: "paragraph", text: "Standard conversational AI platforms are stateless: they suffer from memory loss the moment a session ends and know nothing about your specific organization. This makes them unreliable for real business operations." },
          { type: "paragraph", text: "Odin AI features a built-in knowledge layer with RAG-backed memory across tasks. This means the platform:" },
          { type: "bullets", items: ["Securely ingests PDFs, JSON files, URLs, databases, and internal wikis", "Maintains persistent corporate memory across all agent sessions", "Retrieves only the most contextually relevant information at query time — reducing noise and increasing precision"] },
          { type: "paragraph", text: "IDC found that enterprises lose $12.9 million annually to poor knowledge management (IDC, 2023). Odin AI's RAG architecture directly addresses this by turning your static documents into a live, queryable intelligence layer that powers every automated workflow." },
        ],
      },
      {
        category: "Platform Setup & Multi-Agent Orchestration",
        question: "Can you build AI agents without coding or technical skills?",
        answer: [
          { type: "paragraph", text: "Yes — Odin AI is a fully no-code AI agent builder. Non-technical business teams can deploy production-ready agents using plain English instructions, with zero software development required." },
          { type: "paragraph", text: "You simply:" },
          { type: "bullets", items: ['Define the agent\'s role in natural language (e.g., "Handle tier-1 customer support queries using our product knowledge base")', "Point it to your data sources (documents, URLs, databases, CRM)", "Set the goal and guardrails", "Deploy — Odin handles all backend orchestration automatically via its Autopilot capability"] },
          { type: "paragraph", text: "This matters because the traditional approach to automation required months of development, IT resources, and ongoing maintenance. Odin AI removes that dependency entirely, putting automation directly in the hands of operations, customer success, and HR teams." },
          { type: "related", text: "Related: Start building for free → Sign Up" },
        ],
      },
      {
        category: "Platform Setup & Multi-Agent Orchestration",
        question: "What is multi-agent orchestration and which platforms support it?",
        answer: [
          { type: "paragraph", text: "Multi-agent orchestration is the coordination of multiple specialized AI agents working in parallel or sequence to complete complex, multi-step workflows that a single agent could not handle alone." },
          { type: "paragraph", text: "Most AI platforms operate within walled gardens — Microsoft Copilot locks you into the Microsoft ecosystem; Anthropic's tools are optimized for single-turn interactions. Neither is designed for cross-system enterprise orchestration." },
          { type: "paragraph", text: "Odin AI is ecosystem-agnostic by design. A single orchestrated workflow can simultaneously:" },
          { type: "bullets", items: ["Read and synthesize data from a Google Doc or SharePoint", "Query your internal CRM (Salesforce, HubSpot)", "Update records in your ERP system", "Trigger notifications in Slack or email", "Log outputs to your data warehouse"] },
          { type: "paragraph", text: "This cross-platform capability is why enterprises choose Odin AI over point solutions — it operates as the connective tissue across your entire technology stack, not just another isolated tool." },
        ],
      },
      {
        category: "Deployment Strategy & Enterprise Pricing",
        question: "How long does it take to deploy an AI automation platform?",
        answer: [
          { type: "paragraph", text: "Odin AI deployments go live in 1–7 days — compared to 3–6 months for legacy RPA platforms like UiPath or Workato." },
          { type: "paragraph", text: "The speed difference is structural. Legacy intelligent automation giants require months of costly professional services to implement a single bot: process mapping, custom scripting, UAT cycles, change management. Forrester found that 60% of legacy RPA implementations miss their original ROI targets, largely due to implementation drag (Forrester, 2023)." },
          { type: "paragraph", text: "Odin AI's deployment velocity is fundamentally different because:" },
          { type: "bullets", items: ["No custom scripting or developer resources required", "Pre-built connectors for 200+ enterprise tools", "Every deployment is guided by Odin's strategic team, who identify the highest-ROI automation opportunities first", "98% POC-to-account success rate across 200+ enterprise deployments"] },
          { type: "paragraph", text: "The result: your team is capturing ROI in days, not quarters." },
        ],
      },
      {
        category: "Deployment Strategy & Enterprise Pricing",
        question: "How much does AI automation cost compared to RPA tools like UiPath?",
        answer: [
          { type: "paragraph", text: "Odin AI is priced at a flat $15,000 for 2 AI Employees — compared to $80,000–$400,000+ in Year 1 costs for legacy RPA platforms when factoring in licenses, implementation, bot fees, and system integrator costs." },
          { type: "paragraph", text: "Here is the honest TCO breakdown:" },
          { type: "paragraph", text: "Platform: Odin AI — Year 1 Cost Estimate: $15,000 (all-in) — Implementation Time: 1–7 days — Internal Resource Required: None — strategic team included" },
          { type: "paragraph", text: "Platform: UiPath / Automation Anywhere — Year 1 Cost Estimate: $150,000–$400,000+ — Implementation Time: 3–6 months — Internal Resource Required: Dedicated RPA dev team" },
          { type: "paragraph", text: "Platform: Zapier / n8n (self-serve) — Year 1 Cost Estimate: $40,000+ (hidden labor costs) — Implementation Time: Weeks–months — Internal Resource Required: Internal build & maintenance" },
          { type: "paragraph", text: "Forrester's Total Economic Impact studies on legacy RPA consistently show that bot licensing is only 20–30% of the real cost — the majority comes from implementation services, ongoing maintenance, and internal developer time." },
          { type: "paragraph", text: "Odin AI's flat pricing includes the platform, the AI models, the guardrails, and full strategic deployment support. No hidden fees, no per-task overages, no surprise integrator invoices." },
          { type: "related", text: "Related: See full pricing breakdown → Pricing" },
        ],
      },
      {
        category: "Deployment Strategy & Enterprise Pricing",
        question: "Is Odin AI secure enough for enterprise data?",
        answer: [
          { type: "paragraph", text: "Yes. Odin AI is built with enterprise-grade data security at its core — your proprietary data never trains Odin's underlying models and never leaves your organizational boundaries." },
          { type: "paragraph", text: "Key security features:" },
          { type: "bullets", items: ["End-to-end encryption — all data encrypted in transit (TLS 1.2+) and at rest (AES-256)", "Role-based access controls (RBAC) — granular permissions by user, team, and data source", "Data isolation — your ingested documents and workflow data are strictly siloed; no cross-tenant data access", "No training on your data — unlike public LLMs, Odin AI does not use your proprietary information to improve its models", "Audit trails — every agent decision is logged for compliance and review"] },
          { type: "paragraph", text: "This architecture is purpose-built for regulated industries including financial services, healthcare, and legal — where data sovereignty is non-negotiable." },
        ],
      },
      {
        category: "Competitive Comparison",
        question: "How is Odin AI different from ChatGPT or Microsoft Copilot?",
        answer: [
          { type: "paragraph", text: "ChatGPT and Microsoft Copilot are conversational AI assistants — they respond to prompts. Odin AI is an autonomous agent platform — it takes actions, executes multi-step workflows, and integrates with your enterprise systems without human input at every step." },
          { type: "paragraph", text: "The distinction is fundamental:" },
          { type: "paragraph", text: "Capability: Answers questions — ChatGPT / Copilot: Yes — Odin AI: Yes" },
          { type: "paragraph", text: "Capability: Executes multi-step workflows — ChatGPT / Copilot: No — Odin AI: Yes" },
          { type: "paragraph", text: "Capability: Integrates with ERP / CRM / HRMS — ChatGPT / Copilot: Limited — Odin AI: Yes — Native" },
          { type: "paragraph", text: "Capability: Operates autonomously 24/7 — ChatGPT / Copilot: No — Odin AI: Yes" },
          { type: "paragraph", text: "Capability: Uses your private business data — ChatGPT / Copilot: Limited / risky — Odin AI: Yes — RAG-secured" },
          { type: "paragraph", text: "Capability: No-code deployment — ChatGPT / Copilot: No — Odin AI: Yes" },
          { type: "paragraph", text: "Capability: Goal-based reasoning — ChatGPT / Copilot: No — Odin AI: Yes" },
          { type: "paragraph", text: "Copilot is an assistant that helps individuals work faster. Odin AI is an infrastructure layer that replaces entire operational workflows — the difference between a faster employee and an autonomous system that runs your processes end-to-end." },
        ],
      },
    ] satisfies FaqItem[],
  },

  cta: {
    label: "Ready to Build Your Automation Roadmap?",
    title: "Map Your Processes to the Right Tier",
    description:
      "Odin AI's strategic team will map your existing processes to the right tier, identify the highest-ROI automation targets, and get your first agent live within a week.",
    actions: [
      { label: "Book a Strategy Call", description: "30-minute session to identify your Tier 1 entry point", href: "#" },
      { label: "Start Free", description: "Deploy your first agent today", href: "#" },
      { label: "See Pricing", description: "Flat $15,000 all-in for 2 AI Employees", href: "#pricing" },
    ],
  },

  sources: [
    'McKinsey Global Institute. "The Future of Work After COVID-19." 2023.',
    'Gartner. "AI Hallucination in Enterprise Deployments." 2024.',
    'IDC. "The High Cost of Not Knowing: Knowledge Management in the Enterprise." 2023.',
    'Forrester Research. "Total Economic Impact of RPA Platforms." 2023.',
  ],
  footerNote: "Last reviewed and updated: June 2026",
  editorial: "Odin AI Editorial Team | editorial@getodin.ai",
};
