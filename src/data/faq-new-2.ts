export const FAQ_URLS = {
  demo: "https://getodin.ai/demo",
  signup: "#",
  pricing: "#",
} as const;

export type StatCallout = {
  number: string;
  label: string;
  source?: string;
};

export type InlineCta = {
  label: string;
  target: string;
  primary?: boolean;
};

export type FaqAnswerBlock =
  | { type: "paragraph"; text: string }
  | { type: "bullets"; items: string[] }
  | { type: "numbered"; items: string[] }
  | { type: "stat"; callout: StatCallout }
  | { type: "cta"; cta: InlineCta }
  | { type: "crossLink"; label: string; href: string }
  | { type: "comparisonRef"; label: string; href: string }
  | { type: "trustBadges"; text: string; imageSrc: string; imageAlt: string }
  | { type: "chatgptComparison" }
  | { type: "tcoComparison" };

export type FaqQuestion = {
  id: string;
  question: string;
  answer: FaqAnswerBlock[];
};

export type FaqCategory = {
  id: string;
  anchor: string;
  title: string;
  description: string;
  questions: FaqQuestion[];
};

export const faqNew2Content = {
  meta: {
    title: "Odin AI FAQ — AI Agent Automation for Enterprise",
    description:
      "Everything you need to know about AI agents: architecture, security, pricing, ROI, and the Three-Tier Automation Framework.",
    ogTitle: "Odin AI FAQ — AI Agent Automation for Enterprise",
    ogDescription:
      "Everything you need to know about AI agents: architecture, security, pricing, ROI, and the Three-Tier Automation Framework.",
  },

  hero: {
    headline: "Everything you need to know about AI agents",
    subheadline:
      "Whether you're evaluating options, justifying the investment, or ready to map your first automation — find your answers below.",
    personas: [
      {
        role: "Ops Lead / Automation Champion",
        description:
          '"Does this actually work? Show me real workflows, deploy timelines, and what I can automate first."',
        button: "Show me the automation roadmap",
        target: "#faq-tier-framework",
        icon: "rocket" as const,
      },
      {
        role: "CTO / Head of Engineering",
        description:
          '"How does the architecture work? What are the security guarantees? Will this integrate with our existing stack?"',
        button: "Show me the technical answers",
        target: "#faq-category-core-architecture",
        icon: "shield" as const,
      },
      {
        role: "CFO / VP Finance",
        description:
          '"What\'s the real all-in cost? How does this compare to what we\'re already spending? What\'s the ROI timeline?"',
        button: "Show me the pricing & ROI",
        target: "#faq-category-deployment-pricing",
        icon: "chart" as const,
      },
    ],
  },

  trustBar: {
    stats: [
      { value: "200+", label: "Enterprise deployments" },
      { value: "98%", label: "Reliability target in production" },
      { value: "1–7 days", label: "From decision to live automation" },
      { value: "$15,000", label: "All-in flat pricing for 2 AI Employees" },
      { value: "98%", label: "POC-to-account success rate" },
    ],
    sources: "Sources: McKinsey 2023 · Gartner 2024 · Forrester 2023 · IDC 2023",
  },

  navTabs: [
    { label: "Core architecture", target: "faq-category-core-architecture" },
    { label: "Platform setup", target: "faq-category-platform-setup" },
    { label: "Deployment & pricing", target: "faq-category-deployment-pricing" },
    { label: "Security & data", target: "faq-category-security" },
    { label: "What to automate", target: "faq-tier-framework" },
  ],

  sectionTransition: {
    label: 'From "How It Works" to "What to Automate First"',
    highlights: [
      "which of our processes should we automate first",
      "how complex can these automations get",
      "Automating the wrong process first",
      "200+ deployments",
      "tiered approach",
      "weeks, not quarters",
      "three tiers",
      "Cognitive Depth and Integration Complexity",
      "quick wins",
      "full-scale autonomous operations",
    ],
    stats: [
      { number: "200+", label: "Enterprise deployments guided by Odin's strategic team" },
      { number: "Weeks", label: "Not quarters — ROI from a tiered automation approach" },
    ],
    paragraphs: [
      "The questions above explain how Odin AI works. The natural next question every enterprise team asks is: which of our processes should we automate first — and how complex can these automations get?",
      "This matters more than most teams realise. Automating the wrong process first is the single most common reason enterprise automation initiatives stall: the project is too complex, ROI takes too long to materialise, and momentum dies. Odin AI's strategic team has guided 200+ deployments, and the pattern is consistent — teams that follow a tiered approach prove ROI in weeks, not quarters.",
      "Odin AI organises every business workflow into three tiers based on Cognitive Depth and Integration Complexity. Each tier builds on the last, giving your team a structured roadmap from quick wins to full-scale autonomous operations.",
    ],
  },

  categories: [
    {
      id: "core-architecture",
      anchor: "faq-category-core-architecture",
      title: "Core architecture",
      description:
        "The architecture, the AI, and what makes Odin fundamentally different from rule-based tools.",
      questions: [
        {
          id: "q1-1",
          question: "What is AI business process automation and how does it work?",
          answer: [
            {
              type: "paragraph",
              text: "AI business process automation uses intelligent software agents to execute complex workflows autonomously — without human intervention at each step. Unlike traditional rule-based tools, AI agents interpret goals, make decisions, and adapt in real time.",
            },
            {
              type: "paragraph",
              text: 'Traditional workflow automation platforms like Zapier or n8n rely on rigid, deterministic, node-based systems where a human must manually map out every "if-this-then-that" logic path. Any exception breaks the workflow.',
            },
            {
              type: "paragraph",
              text: "Odin AI takes a fundamentally different approach. Users define a goal and provide the relevant data — Odin's AI agents use advanced reasoning to determine the execution path dynamically. The shift from rule-based automation to goal-based AI agents is the single most important operational change available to enterprise teams in 2024.",
            },
            {
              type: "stat",
              callout: {
                number: "60–70%",
                label: "of employee time is spent on tasks that AI can now automate",
                source: "McKinsey Global Institute, 2023",
              },
            },
          ],
        },
        {
          id: "q1-2",
          question: "How do AI agents avoid hallucinations in enterprise workflows?",
          answer: [
            {
              type: "paragraph",
              text: "Odin AI prevents hallucinations by anchoring every AI decision to your verified business data through proprietary guardrails — not general internet knowledge.",
            },
            {
              type: "paragraph",
              text: "Most enterprise AI automation projects fail because foundational models hallucinate: they confidently generate plausible-sounding but incorrect outputs. Odin solves this by embedding business-data accuracy guardrails directly into its core engine. These guardrails:",
            },
            {
              type: "bullets",
              items: [
                "Restrict the AI to only your ingested, verified organizational data",
                "Flag responses that fall outside confidence thresholds",
                "Maintain audit trails for every agent decision — critical for regulated industries",
              ],
            },
            {
              type: "paragraph",
              text: "The result is the precision required for high-stakes operations like customer support automation, financial document analysis, and compliance workflows — where a hallucination is not just inconvenient, it is a liability.",
            },
            {
              type: "stat",
              callout: {
                number: "30%",
                label: "of AI pilot failures are caused by hallucination in production environments",
                source: "Gartner, 2024",
              },
            },
            {
              type: "stat",
              callout: {
                number: "98%",
                label: "reliability target in production across Odin AI deployments",
              },
            },
          ],
        },
        {
          id: "q1-3",
          question: "What is RAG-based AI and why does it matter for enterprise knowledge management?",
          answer: [
            {
              type: "paragraph",
              text: "RAG (Retrieval-Augmented Generation) is an AI architecture that grounds every response in your actual business documents — making it dramatically more accurate and relevant than a standard LLM operating from general training data alone.",
            },
            {
              type: "paragraph",
              text: "Standard conversational AI platforms are stateless: they suffer from memory loss the moment a session ends and know nothing about your specific organization. This makes them unreliable for real business operations.",
            },
            {
              type: "paragraph",
              text: "Odin AI features a built-in knowledge layer with RAG-backed memory across tasks. This means the platform:",
            },
            {
              type: "bullets",
              items: [
                "Securely ingests PDFs, JSON files, URLs, databases, and internal wikis",
                "Maintains persistent corporate memory across all agent sessions",
                "Retrieves only the most contextually relevant information at query time — reducing noise and increasing precision",
              ],
            },
            {
              type: "stat",
              callout: {
                number: "$12.9M",
                label: "lost annually by enterprises due to poor knowledge management",
                source: "IDC, 2023",
              },
            },
          ],
        },
      ],
    },
    {
      id: "platform-setup",
      anchor: "faq-category-platform-setup",
      title: "Platform setup",
      description: "No-code deployment and multi-agent orchestration across your enterprise stack.",
      questions: [
        {
          id: "q4-2",
          question: "Can you build AI agents without coding or technical skills?",
          answer: [
            {
              type: "paragraph",
              text: "Yes — Odin AI is a fully no-code AI agent builder. Non-technical business teams can deploy production-ready agents using plain English instructions, with zero software development required.",
            },
            { type: "paragraph", text: "You simply:" },
            {
              type: "numbered",
              items: [
                'Define the agent\'s role in natural language (e.g., "Handle tier-1 customer support queries using our product knowledge base")',
                "Point it to your data sources (documents, URLs, databases, CRM)",
                "Set the goal and guardrails",
                "Deploy — Odin handles all backend orchestration automatically via its Autopilot capability",
              ],
            },
            {
              type: "paragraph",
              text: "This matters because the traditional approach to automation required months of development, IT resources, and ongoing maintenance. Odin AI removes that dependency entirely, putting automation directly in the hands of operations, customer success, and HR teams.",
            },
            { type: "cta", cta: { label: "Start building for free →", target: FAQ_URLS.signup } },
            { type: "crossLink", label: "→ See a live demo", href: FAQ_URLS.demo },
          ],
        },
        {
          id: "q4-3",
          question: "What is multi-agent orchestration and which platforms support it?",
          answer: [
            {
              type: "paragraph",
              text: "Multi-agent orchestration is the coordination of multiple specialized AI agents working in parallel or sequence to complete complex, multi-step workflows that a single agent could not handle alone.",
            },
            {
              type: "paragraph",
              text: "Most AI platforms operate within walled gardens — Microsoft Copilot locks you into the Microsoft ecosystem; Anthropic's tools are optimized for single-turn interactions. Neither is designed for cross-system enterprise orchestration.",
            },
            { type: "paragraph", text: "Odin AI is ecosystem-agnostic by design. A single orchestrated workflow can simultaneously:" },
            {
              type: "bullets",
              items: [
                "Read and synthesize data from a Google Doc or SharePoint",
                "Query your internal CRM (Salesforce, HubSpot)",
                "Update records in your ERP system",
                "Trigger notifications in Slack or email",
                "Log outputs to your data warehouse",
              ],
            },
            {
              type: "paragraph",
              text: "This cross-platform capability is why enterprises choose Odin AI over point solutions — it operates as the connective tissue across your entire technology stack, not just another isolated tool.",
            },
          ],
        },
      ],
    },
    {
      id: "deployment-pricing",
      anchor: "faq-category-deployment-pricing",
      title: "Deployment & pricing",
      description:
        "Deployment timelines, flat pricing, and how Odin compares to conversational AI assistants.",
      questions: [
        {
          id: "q4-1",
          question: "How long does it take to deploy an AI automation platform?",
          answer: [
            {
              type: "paragraph",
              text: "Odin AI deployments go live in 1–7 days — compared to 3–6 months for legacy RPA platforms like UiPath or Workato.",
            },
            {
              type: "paragraph",
              text: "The speed difference is structural. Legacy intelligent automation giants require months of costly professional services to implement a single bot: process mapping, custom scripting, UAT cycles, change management.",
            },
            { type: "paragraph", text: "Odin AI's deployment velocity is fundamentally different because:" },
            {
              type: "bullets",
              items: [
                "No custom scripting or developer resources required",
                "Pre-built connectors for 200+ enterprise tools",
                "Every deployment is guided by Odin's strategic team, who identify the highest-ROI automation opportunities first",
                "98% POC-to-account success rate across 200+ enterprise deployments",
              ],
            },
            {
              type: "stat",
              callout: {
                number: "60%",
                label: "of legacy RPA implementations miss their original ROI targets, largely due to implementation drag",
                source: "Forrester, 2023",
              },
            },
          ],
        },
        {
          id: "q3-1",
          question: "How much does AI automation cost compared to RPA tools like UiPath?",
          answer: [
            {
              type: "paragraph",
              text: "Odin AI is priced at a flat $15,000 for 2 AI Employees — compared to $80,000–$400,000+ in Year 1 costs for legacy RPA platforms when factoring in licenses, implementation, bot fees, and system integrator costs.",
            },
            {
              type: "paragraph",
              text: "Forrester's Total Economic Impact studies on legacy RPA consistently show that bot licensing is only 20–30% of the real cost — the majority comes from implementation services, ongoing maintenance, and internal developer time.",
            },
            {
              type: "paragraph",
              text: "Odin AI's flat pricing includes the platform, the AI models, the guardrails, and full strategic deployment support. No hidden fees, no per-task overages, no surprise integrator invoices.",
            },
            { type: "tcoComparison" },
            { type: "cta", cta: { label: "Get a custom TCO comparison →", target: FAQ_URLS.demo } },
          ],
        },
        {
          id: "q1-4",
          question: "How is Odin AI different from ChatGPT or Microsoft Copilot?",
          answer: [
            {
              type: "paragraph",
              text: "ChatGPT and Microsoft Copilot are conversational AI assistants — they respond to prompts. Odin AI is an autonomous agent platform — it takes actions, executes multi-step workflows, and integrates with your enterprise systems without human input at every step.",
            },
            { type: "chatgptComparison" },
            {
              type: "paragraph",
              text: "Copilot is an assistant that helps individuals work faster. Odin AI is an infrastructure layer that replaces entire operational workflows — the difference between a faster employee and an autonomous system that runs your processes end-to-end.",
            },
          ],
        },
      ],
    },
    {
      id: "security",
      anchor: "faq-category-security",
      title: "Security & data",
      description:
        'How Odin handles your most sensitive organizational data — and what "enterprise-grade" actually means in practice.',
      questions: [
        {
          id: "q2-1",
          question: "Is Odin AI secure enough for enterprise data?",
          answer: [
            {
              type: "paragraph",
              text: "Yes. Odin AI is built with enterprise-grade data security at its core — your proprietary data never trains Odin's underlying models and never leaves your organizational boundaries.",
            },
            {
              type: "trustBadges",
              text: "Odin is certified with SoC2, ISO, CCPA, HIPAA, and GDPR",
              imageSrc: "/images/hero-trust-logos.png",
              imageAlt: "HIPAA, GDPR, SOC 2, ISO 27001, and CCPA compliance certifications",
            },
            { type: "paragraph", text: "Key security features:" },
            {
              type: "bullets",
              items: [
                "End-to-end encryption: All data encrypted in transit (TLS 1.2+) and at rest (AES-256)",
                "Role-based access controls (RBAC): Granular permissions by user, team, and data source",
                "Data isolation: Your ingested documents and workflow data are strictly siloed — no cross-tenant data access",
                "No training on your data: Unlike public LLMs, Odin AI does not use your proprietary information to improve its models",
                "Audit trails: Every agent decision is logged for compliance and review",
              ],
            },
            {
              type: "paragraph",
              text: "This architecture is purpose-built for regulated industries including financial services, healthcare, and legal — where data sovereignty is non-negotiable.",
            },
            {
              type: "cta",
              cta: { label: "Book a security review call →", target: FAQ_URLS.demo },
            },
          ],
        },
      ],
    },
  ] satisfies FaqCategory[],

  tierFramework: {
    sectionLabel: "Types of Business Processes Odin AI Automates",
    title: "The Three-Tier Automation Framework",
    description:
      "Most enterprises start at Tier 1, prove ROI within 30 days, and expand to Tier 2 and Tier 3 within the same quarter. Odin AI's strategic team helps you identify the right entry point for your specific operational context and builds upward from there.",
    tiers: [
      {
        tier: 1,
        badge: "Start here",
        badgeStyle: "success" as const,
        title: "Focused Processes",
        subtitle: "Digital Clerk",
        deployTime: "1–3 days",
        complexity: "Low complexity",
        description:
          "High-volume, repetitive tasks with clear rules and a single data source. Fast to deploy, immediately measurable ROI.",
        properties: ["Static logic", "Single data source", "Binary decisions", "No exceptions"],
        examples: "Customer ID Verification · Document processing · Data entry validation",
        primaryValue: "Efficiency & accuracy",
        detailTitle: "Tier 1: Focused Business Processes",
        highlightId: "tier-1",
        detailBlocks: [
          {
            type: "paragraph",
            text: "Tier 1 covers high-volume, repetitive tasks with clear rules and a single data source. Think of it as deploying a highly efficient Digital Clerk — fast, accurate, and tireless.",
          },
          { type: "paragraph", text: "Characteristics:" },
          {
            type: "bullets",
            items: [
              "Static, rules-based logic",
              "Single data source",
              "Binary decision-making: Pass/Fail, Yes/No, Approve/Reject",
              "Deploy in 1–3 days",
            ],
          },
          {
            type: "paragraph",
            text: 'Real-world example — Automated Customer ID Verification: A customer uploads a passport or driver\'s license during onboarding. The Odin agent performs instant OCR extraction, cross-references the fields against a validation database, and automatically flags the profile as "Pass" or "Fail" — with zero human review required for standard cases.',
          },
          {
            type: "stat",
            callout: {
              number: "8–10 hrs",
              label: "Saved per 100 onboarding events with automated ID verification",
            },
          },
        ] as FaqAnswerBlock[],
      },
      {
        tier: 2,
        badge: "Most deployed",
        badgeStyle: "accent" as const,
        title: "Strategic Processes",
        subtitle: "Digital Supervisor",
        deployTime: "3–7 days",
        complexity: "Medium–high complexity",
        description:
          "Multi-system workflows with exceptions, approvals, and cross-departmental handoffs. The velocity engine for operations teams.",
        properties: ["Orchestrated logic", "Multiple systems", "Exception handling", "Bidirectional APIs"],
        examples: "Employee onboarding · Invoice processing · Compliance workflows",
        primaryValue: "Velocity & throughput",
        detailTitle: "Tier 2: Strategic Business Processes",
        highlightId: "tier-2",
        detailBlocks: [
          {
            type: "paragraph",
            text: "Tier 2 covers multi-system workflows with exceptions, approvals, and cross-departmental handoffs. Think of it as deploying a Digital Supervisor capable of managing an entire department's operational flow.",
          },
          { type: "paragraph", text: "Characteristics:" },
          {
            type: "bullets",
            items: [
              "Orchestrated, system-based logic with dynamic branching",
              "Multiple data sources with bidirectional API connections to 2+ enterprise systems",
              "Handles exceptions, escalations, and multi-party approvals",
              "Deploy in 3–7 days",
            ],
          },
          {
            type: "paragraph",
            text: 'Real-world example — End-to-End Employee Onboarding: The agent collects new hire documentation and validates each file. If a document is blurry or incomplete, it autonomously contacts the recruit to request a clean re-upload. It then checks for duplicates in the HRMS, creates a synchronised employee profile in the ERP, and triggers a "Ready for Training" notification to the hiring manager.',
          },
          {
            type: "stat",
            callout: {
              number: "2 hrs",
              label: "Standard onboarding shrinks from 3–5 days of manual coordination to under 2 hours",
            },
          },
        ] as FaqAnswerBlock[],
      },
      {
        tier: 3,
        badge: "Revenue growth",
        badgeStyle: "purple" as const,
        title: "Bespoke Processes",
        subtitle: "Digital Subject Matter Expert",
        deployTime: "5–14 days",
        complexity: "Extreme complexity",
        description:
          "Revenue-generating workflows with natural language, specialized logic, and real-time data. Where automation moves from cost reduction to active growth.",
        properties: ["Cognitive reasoning", "Real-time data feeds", "NLP required", "Proactive recommendations"],
        examples: "Channel ordering agent · Multilingual client outreach · Dynamic pricing workflows",
        primaryValue: "Revenue growth & scale",
        detailTitle: "Tier 3: Bespoke Business Processes",
        highlightId: "tier-3",
        detailBlocks: [
          {
            type: "paragraph",
            text: "Tier 3 covers revenue-generating workflows requiring natural language, specialized logic, and real-time data. Think of it as deploying a Digital Subject Matter Expert — engineered not just to save costs, but to directly grow revenue.",
          },
          { type: "paragraph", text: "Characteristics:" },
          {
            type: "bullets",
            items: [
              "Cognitive, outcome-based logic with NLP and live data integration",
              "Multiple live feeds: real-time inventory, pricing catalogs, order history, CRM",
              "Proactive decision-making with contextual recommendations",
              "Deploy in 5–14 days",
            ],
          },
          {
            type: "paragraph",
            text: 'Real-world example — Global Channel Ordering Agent: The agent initiates an outbound chat with a regional distributor in their preferred language. It understands the distributor\'s operational intent, references historical order patterns, and synthesizes a smart recommendation: "You usually order Product X, but Product Y is currently on promotion and your inventory is running low — shall I add it to the order?" Upon verbal agreement, the agent pushes the finalised order directly into the supply chain ERP.',
          },
          {
            type: "stat",
            callout: {
              number: "5×",
              label: "More B2B clients engaged simultaneously vs. a human sales representative",
            },
          },
        ] as FaqAnswerBlock[],
      },
    ],
  },

  selectionMatrix: {
    title: "Automation Tier Selection Matrix",
    description: "Use this matrix to identify which tier fits each process on your automation roadmap:",
    headers: ["", "Tier 1: Focused", "Tier 2: Strategic", "Tier 3: Bespoke"],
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

  sourcesFooter: {
    title: "Sources",
    items: [
      'McKinsey Global Institute. "The Future of Work After COVID-19." 2023.',
      'Gartner. "AI Hallucination in Enterprise Deployments." 2024.',
      'IDC. "The High Cost of Not Knowing: Knowledge Management in the Enterprise." 2023.',
      'Forrester Research. "Total Economic Impact of RPA Platforms." 2023.',
    ],
    lastReviewed: "Last reviewed and updated: June 2026",
    editorial: "Odin AI Editorial Team | editorial@getodin.ai",
  },

  comparisons: {
    chatgpt: {
      anchor: "faq-comparison-chatgpt",
      title: "How is Odin AI different from ChatGPT or Microsoft Copilot?",
      odinBadge: "The autonomous choice",
      headers: ["Capability", "ChatGPT / Copilot", "Odin AI"],
      comparisonGuide: {
        prefix: "See how we stack up against the competition in this ",
        linkLabel: "Market Comparison Guide",
        href: "/competitive-benchmarking",
      },
      rows: [
        { capability: "Answers questions", chatgpt: "yes", odin: "yes" },
        { capability: "Executes multi-step workflows", chatgpt: "no", odin: "yes" },
        { capability: "Integrates with ERP / CRM / HRMS", chatgpt: "limited", odin: "yes-native" },
        { capability: "Operates autonomously 24/7", chatgpt: "no", odin: "yes" },
        { capability: "Uses your private business data", chatgpt: "warning", odin: "yes-rag" },
        { capability: "No-code deployment", chatgpt: "no", odin: "yes" },
        { capability: "Goal-based reasoning", chatgpt: "no", odin: "yes" },
      ],
    },
    tco: {
      anchor: "faq-comparison-tco",
      title: "Total cost of ownership: Year 1",
      description: "Bot licensing is only 20–30% of the real cost of legacy RPA. Here's the honest breakdown.",
      odinBadge: "Flat pricing · No surprises",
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
          platform: "UiPath / Workato",
          cost: "$150,000–$400,000+",
          time: "3–6 months",
          resources: "Dedicated RPA dev team",
          warning: true,
        },
        {
          platform: "Zapier / n8n (self-serve)",
          cost: "$40,000+ (hidden labor costs)",
          time: "Weeks–months",
          resources: "Internal build & maintenance",
        },
      ],
      source: 'Source: Forrester Research, "Total Economic Impact of RPA Platforms," 2023',
      includedHeading: "What's included in Odin's $15,000",
      includedItems: [
        "The platform and all AI models",
        "Full strategic deployment support from Odin's team",
        "All guardrails and security infrastructure",
        "Pre-built connectors for 200+ enterprise tools",
      ],
    },
  },

  ctaFooter: {
    title: "Ready to build your automation roadmap?",
    description:
      "Odin AI's strategic team will map your existing processes to the right tier, identify the highest-ROI automation opportunities first, and get your first agent live within a week.",
    cards: [
      {
        icon: "calendar" as const,
        heading: "Book a Strategy Call",
        description: "30-minute session to identify your Tier 1 entry point and highest-ROI automation target.",
        button: "Book now →",
        href: FAQ_URLS.demo,
        variant: "primary" as const,
      },
      {
        icon: "rocket" as const,
        heading: "Start Free",
        description: "Deploy your first agent today. No developer resources, no long implementation. Live in days.",
        button: "Start building →",
        href: FAQ_URLS.signup,
        variant: "secondary" as const,
      },
      {
        icon: "document" as const,
        heading: "See Full Pricing",
        description: "Flat $15,000 all-in for 2 AI Employees. Full breakdown with no hidden fees.",
        button: "View pricing →",
        href: FAQ_URLS.pricing,
        variant: "ghost" as const,
      },
    ],
  },

  stickyCta: {
    text: "Ready to find your first automation?",
    mobileText: "Book a strategy call →",
    button: "Book a 30-minute strategy call",
    href: FAQ_URLS.demo,
    storageKey: "faq-cta-dismissed",
  },
};

/** Plain-text excerpt for JSON-LD (first 2–3 sentences) */
export function answerToPlainText(blocks: FaqAnswerBlock[]): string {
  const parts: string[] = [];
  for (const block of blocks) {
    if (block.type === "paragraph") parts.push(block.text);
    if (block.type === "trustBadges") parts.push(block.text);
    if (block.type === "bullets") parts.push(...block.items);
    if (block.type === "numbered") parts.push(...block.items);
    if (parts.join(" ").length > 400) break;
  }
  return parts.join(" ").slice(0, 500);
}

export function buildFaqJsonLd() {
  const mainEntity = faqNew2Content.categories.flatMap((cat) =>
    cat.questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answerToPlainText(q.answer),
      },
    })),
  );

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity,
  };
}
