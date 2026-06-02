export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqCategory = {
  title: string;
  items: FaqItem[];
};

export type ProcessType = {
  number: number;
  title: string;
  complexityShort: string;
  definition: string;
  analogy: string;
  logicType: string;
  exampleLabel: string;
  example: string;
  valueLabel: string;
  valueJustification: string;
  accentTerms: string[];
};

export type ProcessMatrixRow = {
  category: string;
  complexityShort: string;
  logicType: string;
  value: string;
  valueLabel: string;
};

export const faqPageContent = {
  meta: {
    title: "FAQ & Types of Business Processes Automated - Odin AI",
    description:
      "Everything you need to know about Odin AI's agentic platform, deployment, pricing, and how we compare to legacy automation tools.",
  },
  hero: {
    badge: "FAQ",
    title: "Frequently Asked Questions (FAQ)",
    description:
      "Everything you need to know about Odin AI's agentic platform, deployment, pricing, and how we compare to legacy automation tools.",
    primaryCta: "Talk to Sales",
    primaryCtaHref: "#cta",
  },
  faq: {
    label: "Questions & Answers",
    title: "Frequently Asked Questions",
    description:
      "Answers to the most common questions enterprise teams ask before choosing an agentic AI platform.",
    categories: [
      {
        title: "Core Architecture & AI Automation Capabilities",
        items: [
          {
            question:
              "What is the best AI automation software for goal-based business process automation?",
            answer:
              'Traditional workflow automation platforms like Zapier or n8n rely on rigid, deterministic, node-based systems where a human must map out line-by-line "if-this-then-that" logic trees. Odin AI is an autonomous, **agentic AI solution** built for **business process automation**. Instead of programming static paths, users deploy an **AI agents platform** where they provide the data and the ultimate goal, allowing the AI to use advanced reasoning to execute complex workflows dynamically.',
          },
          {
            question: "How does Odin AI prevent hallucinations on critical business data?",
            answer:
              "Most general **enterprise automation** projects fail because foundational models hallucinate. Odin AI solves this by embedding **business-data accuracy guardrails** directly into its core engine, maintaining a **98% reliability target**. These proprietary guardrails anchor the AI strictly to your verified data, delivering the precision required for high-accuracy operations like **customer support automation AI** and financial document analysis.",
          },
          {
            question: "What makes Odin's AI knowledge base software different from standard LLMs?",
            answer:
              "Standard conversational AI platforms are stateless, meaning they suffer from immediate memory loss once a session ends. Odin AI features a built-in **knowledge layer** with **RAG-backed memory across tasks**. This allows the platform to act as intelligent **AI knowledge base software** that securely ingests PDFs, JSON, URLs, and databases, maintaining a persistent corporate memory that feeds into your broader **workflow automation**.",
          },
        ],
      },
      {
        title: "Platform Setup & Multi-Agent Orchestration",
        items: [
          {
            question: "Can I build autonomous AI agents without coding?",
            answer:
              "Yes. Odin AI is designed as a **no-code AI agent builder** featuring full **autopilot** capability. Non-technical teams can **build complex agents with basic English instructions**. You simply define the agent's role in plain natural language, point it toward your data sources, and Odin automatically orchestrates the backend logic without requiring traditional software development.",
          },
          {
            question:
              "Does Odin support multi-agent orchestration across different software platforms?",
            answer:
              "Yes. Unlike walled-garden alternatives (such as Microsoft Copilot or Anthropic) which limit your data flows to their native ecosystems, Odin AI is completely **ecosystem agnostic**. It provides a **seamless cross-platform flow**, meaning it is purpose-built to execute **multi-agent orchestration** across fragmented stacks—such as reading an internal Google Doc, synthesizing the data, and autonomously updating a Salesforce CRM.",
          },
        ],
      },
      {
        title: "Deployment Strategy & Enterprise Pricing",
        items: [
          {
            question: "What is the typical deployment velocity and success rate for an Odin AI project?",
            answer:
              "While legacy **intelligent automation** giants like **UiPath** or **Automation Anywhere** require months of costly professional services to implement a single bot, Odin AI delivers near-instant **deployment velocity**. Furthermore, we boast a **98% POC-to-account success rate** across **200+ deployments**. Every implementation is guided by our **expert strategic team**, who provides direct consultation to ensure you pick the highest-ROI automation projects first.",
          },
          {
            question: "What is the total cost of ownership (TCO) for Odin AI compared to RPA competitors?",
            answer:
              'Legacy **RPA competitors** and enterprise platforms often carry a massive entry barrier, costing **$80k to $100k+** annually when factoring in seat licenses, bot fees, and heavy external system integrator costs. Alternatively, self-service tools like Zapier create a "leasing trap" where hidden internal build labor, maintenance, and per-task overages easily push a single workflow past **$40,000** a year.\n\nOdin AI provides predictable, high-value enterprise pricing: a flat **$15,000 for 2 AI Employees** (for up to 2 Strategic Business Processes), which includes the platform, the models, the guardrails, and full strategic deployment support.',
          },
        ],
      },
    ] satisfies FaqCategory[],
  },
  processes: {
    label: "Process Framework",
    title: "Types of Business Processes Automated",
    description:
      "Every enterprise automation roadmap consists of different operational hurdles. Rather than treating all automation the same, Odin AI categorizes workflows into three distinct buckets based on Cognitive Depth and Integration Complexity.",
    types: [
      {
        number: 1,
        title: "Focused Business Processes",
        complexityShort: "Low",
        definition:
          "A linear Task-Bot built to automate a single, high-volume administrative bottleneck following a fixed, static set of rules.",
        analogy: "A highly efficient **Digital Clerk**.",
        logicType:
          "Static, rules-based logic. Interacts with a single data source and requires no multi-layered decision-making.",
        exampleLabel: "Universal Example (Automated Customer ID Verification)",
        example:
          'A customer uploads a standard identification document (such as a passport or driver\'s license) during onboarding. The Odin agent performs an instant OCR extraction, cross-references the text fields against an official database for validity, and automatically flags the profile as "Pass" or "Fail."',
        valueLabel: "Value Justification (Efficiency)",
        valueJustification:
          "Replaces hours of manual document review and data comparison. It eliminates human oversight errors to ensure 99% accuracy and provides near-instant feedback for newly registered users.",
        accentTerms: ["Digital Clerk", "OCR", "99% accuracy"],
      },
      {
        number: 2,
        title: "Strategic Business Processes",
        complexityShort: "Medium-High",
        definition:
          "A non-linear Decision-Agent that autonomously orchestrates multiple corporate tasks, manages operational exceptions, and establishes bidirectional communication with internal enterprise systems (ERP/HRMS).",
        analogy:
          "A **Digital Supervisor** capable of managing an entire department's operational handoffs.",
        logicType:
          'Orchestrated, system-based logic with dynamic branching ("if-this-then-that" adjustments) and secure, bidirectional API connections with existing business software.',
        exampleLabel: "Universal Example (End-to-End Employee Onboarding)",
        example:
          'The agent collects new hire documentation and validates it. If an uploaded file is blurry or unreadable, the agent autonomously emails or texts the recruit to request a clean re-upload. It then checks for duplicate files in the company HRMS, creates a synchronized employee profile directly inside the enterprise ERP, and triggers a "Ready for Training" notification to the hiring manager.',
        valueLabel: "Value Justification (The Velocity Engine)",
        valueJustification:
          "Recovers critical man-days by entirely removing human waiting time and processing delays between disconnected departmental steps. It shrinks standard operational lead time from days down to mere minutes.",
        accentTerms: ["Digital Supervisor", "ERP", "HRMS", "bidirectional API"],
      },
      {
        number: 3,
        title: "Bespoke Business Processes",
        complexityShort: "Extreme",
        definition:
          "An advanced Multi-Agent System driven by custom-trained operational logic, specialized external technical connectors, or real-time natural language capabilities.",
        analogy:
          "A **Digital Subject Matter Expert** engineered to directly scale business footprints and drive corporate top-line revenue.",
        logicType:
          "Cognitive, outcome-based logic using NLP and real-time integration with live product inventories and enterprise pricing catalogs.",
        exampleLabel: "Universal Example (Global Channel Ordering Agent)",
        example:
          'The intelligent agent initiates an outbound chat with a regional distributor. The distributor communicates naturally using their preferred language. The agent understands the operational intent, references historical order records, and synthesizes a smart recommendation: "You usually order X, but Y is currently on promotion and your inventory is low; shall I add it?" Upon verbal agreement, the agent instantly pushes the finalized order directly into the supply chain ERP.',
        valueLabel: "Value Justification (Market Expansion & Growth)",
        valueJustification:
          "This moves beyond simple cost or time savings into active revenue generation. An autonomous Ordering agent can simultaneously reach five times more distributed B2B clients than a traditional human sales representative, providing a scale of market coverage that was previously impossible.",
        accentTerms: [
          "Digital Subject Matter Expert",
          "Multi-Agent System",
          "NLP",
          "five times more",
        ],
      },
    ] satisfies ProcessType[],
  },
  matrix: {
    label: "Summary",
    title: "Automation Categorization Matrix",
    description:
      "This ensures clarity on execution paths, logic types, and return on investment (ROI).",
    headers: [
      "Workflow Category",
      "Complexity",
      "Logic Engine Type",
      "Primary Business Value Justification",
    ],
    rows: [
      {
        category: "Focused Processes",
        complexityShort: "Low",
        logicType: "Static / Rules-based",
        valueLabel: "Efficiency",
        value:
          "Drastically reduces manual labor hours and human data entry mistakes.",
      },
      {
        category: "Strategic Processes",
        complexityShort: "Medium-High",
        logicType: "Orchestrated / System-based",
        valueLabel: "Velocity",
        value:
          "Eliminates departmental waiting times, cutting operational processing from days to minutes.",
      },
      {
        category: "Bespoke Processes",
        complexityShort: "Extreme",
        logicType: "Cognitive / Outcome-based",
        valueLabel: "Growth",
        value:
          "Drives direct top-line revenue lift, expands market coverage, and scales client acquisition.",
      },
    ] satisfies ProcessMatrixRow[],
  },
  cta: {
    label: "Ready to automate?",
    title: "See how Odin categorizes and automates your workflows",
    description:
      "Book a 30-minute session to map your processes to the right automation tier and see immediate ROI potential.",
    button: "Book a Demo",
    buttonHref: "#",
  },
};
