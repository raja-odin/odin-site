/**
 * Odin x Automation Anywhere OEM Partner Deck (AWS discussion draft).
 * Copy extracted from Odin_x_AAI_OEM_Partner_Deck_AWS.pptx — do not paraphrase.
 */

export const DECK_FOOTER = "Odin x Automation Anywhere OEM Partner Deck | AWS discussion draft";

export type ExecPillar = {
  title: string;
  subtitle: string;
  bullets: string[];
};

export type OEMStep = {
  step: string;
  title: string;
  body: string;
};

export type CapabilityItem = {
  title: string;
  body: string;
};

export type GtmStep = {
  title: string;
  body: string;
};

export type CaseStat = { value: string; label: string };

export type CaseStudySlide = {
  kind: "case-study";
  title: string;
  vertical: string;
  proofPointLabel: string;
  heroValue: string;
  heroLabel: string;
  flow: string;
  outcomeHeading: string;
  outcomeBody: string;
  stats: CaseStat[];
  capabilitiesHeading: string;
  capabilities: string[];
  source?: string;
};

export type DeckSlide =
  | {
      kind: "cover";
      eyebrow: string;
      titleLine1: string;
      titleLine2: string;
      subtitle: string;
      preparedFor: string;
    }
  | {
      kind: "exec-summary";
      title: string;
      subtitle: string;
      pillars: ExecPillar[];
      draftNote: string;
      source: string;
    }
  | {
      kind: "oem-model";
      title: string;
      subtitle: string;
      steps: OEMStep[];
      result: string;
    }
  | {
      kind: "capability-map";
      title: string;
      subtitle: string;
      items: CapabilityItem[];
    }
  | {
      kind: "gtm-flow";
      title: string;
      subtitle: string;
      steps: GtmStep[];
      closing: string;
    }
  | {
      kind: "positioning";
      title: string;
      subtitle: string;
      promiseTitle: string;
      promises: string[];
      categoriesTitle: string;
      categories: string[];
      whyTitle: string;
      whyPoints: string[];
    }
  | {
      kind: "aws-architecture";
      title: string;
      subtitle: string;
      layers: { title: string; body: string }[];
      takeaway: string;
    }
  | {
      kind: "proof-portfolio";
      title: string;
      subtitle: string;
      metrics: { value: string; label: string }[];
      launchCount: string;
      launchLabel: string;
      customers: string[];
      sourcePrimary: string;
      sourceSecondary: string;
    }
  | CaseStudySlide
  | {
      kind: "why-aws";
      title: string;
      subtitle: string;
      sections: { title: string; paragraphs: string[] }[];
      suggestedAsk: string;
      source: string;
    }
  | {
      kind: "next-steps";
      title: string;
      subtitle: string;
      steps: { title: string; body: string }[];
      goal: string;
    };

export const OEM_AWS_DECK_SLIDES: DeckSlide[] = [
  {
    kind: "cover",
    eyebrow: "AWS DISCUSSION DRAFT",
    titleLine1: "Odin x Automation Anywhere",
    titleLine2: "OEM Partner Deck",
    subtitle:
      "How Odin powers white-labeled enterprise Gen AI, RAG, and agentic automation offerings that partners can take to market as their own solution.",
    preparedFor: "Prepared for: AWS partnership conversation",
  },
  {
    kind: "exec-summary",
    title: "Executive Summary",
    subtitle: "What AWS should understand from the Odin x AAI model",
    pillars: [
      {
        title: "OEM engine underneath a partner brand",
        subtitle: "",
        bullets: [
          "Odin provides the Gen AI, RAG, agent orchestration, knowledge, automation, and enterprise deployment layer.",
          "AAI can package the experience under its own market narrative and customer relationships.",
        ],
      },
      {
        title: "Enterprise proof, not platform theory",
        subtitle: "",
        bullets: [
          "The platform pattern supports finance reporting, contract review, document intelligence, field operations, and multi-agent workflows.",
          "Public proof points cite 200+ enterprise deployments and 1.1M+ hours saved.",
        ],
      },
      {
        title: "AWS relevance",
        subtitle: "",
        bullets: [
          "AWS can map Odin to Bedrock, storage, security, networking, databases, and enterprise cloud deployment patterns.",
          "The OEM model creates a repeatable route from infrastructure to business outcomes.",
        ],
      },
    ],
    draftNote:
      "Draft note: validate AAI product names, exact packaging, and public claims before external distribution.",
    source: "Source: getodin.ai/accelerator-growth",
  },
  {
    kind: "oem-model",
    title: "OEM Partnership Model",
    subtitle: "How Odin becomes a partner-owned Gen AI and RAG solution",
    steps: [
      {
        step: "01",
        title: "Odin Platform Core",
        body: "Agents, RAG, automator workflows, knowledge base, integrations, observability, and enterprise controls.",
      },
      {
        step: "02",
        title: "AAI Branded Experience",
        body: "White-labeled UI, solution packaging, sales narrative, implementation playbooks, and account ownership.",
      },
      {
        step: "03",
        title: "Enterprise Customer Outcome",
        body: "Use-case-specific AI automation deployed into customer workflows with measurable business impact.",
      },
    ],
    result:
      "Result: AAI can lead with its own AI automation strategy while Odin supplies the proven product foundation and delivery accelerators.",
  },
  {
    kind: "capability-map",
    title: "What AAI Can OEM From Odin",
    subtitle: "Capability map for a white-labeled Gen AI / RAG / automation offer",
    items: [
      {
        title: "RAG and Knowledge",
        body: "Ground AI responses in enterprise documents, policies, tickets, contracts, reports, and operational data.",
      },
      {
        title: "AI Agents",
        body: "Specialized agents for analysis, support, reporting, triage, extraction, and workflow execution.",
      },
      {
        title: "No-Code Automator",
        body: "Workflow orchestration across 200+ integrations, APIs, approvals, exception queues, and human review.",
      },
      {
        title: "Chat and Copilot UX",
        body: "Branded assistants, embedded chat, guided actions, citations, and end-user task completion.",
      },
      {
        title: "Enterprise Deployment",
        body: "On-premise or private-cloud patterns, security posture, monitoring, and implementation playbooks.",
      },
      {
        title: "Outcome Framework",
        body: "Discovery, build, launch, dashboards, adoption, and ROI measurement for repeatable deployments.",
      },
    ],
  },
  {
    kind: "gtm-flow",
    title: "White-Label Go-to-Market Flow",
    subtitle: "How a partner takes Odin-powered capabilities to market under its own AI solution",
    steps: [
      {
        title: "Package",
        body: "Define partner-branded AI automation solution and vertical plays.",
      },
      {
        title: "Position",
        body: "Lead with Gen AI, RAG, document intelligence, and agentic workflow outcomes.",
      },
      {
        title: "Pilot",
        body: "Use Odin delivery framework to move from blueprint to production quickly.",
      },
      {
        title: "Scale",
        body: "Expand from validated workflows into cross-department automation programs.",
      },
    ],
    closing:
      "AAI owns the customer-facing story; Odin provides the reusable AI product and implementation substrate.",
  },
  {
    kind: "positioning",
    title: "How AAI Can Position It",
    subtitle: "A partner-ready narrative for enterprise buyers",
    promiseTitle: "Customer-facing promise",
    promises: [
      "Move beyond AI pilots into live operations.",
      "Connect enterprise knowledge to AI agents.",
      "Automate repetitive, document-heavy workflows.",
      "Keep humans in the loop for trust.",
    ],
    categoriesTitle: "Offer categories",
    categories: [
      "Enterprise RAG assistants",
      "Document intelligence and extraction",
      "Finance and operations reporting",
      "Customer and employee support copilots",
      "Multi-agent process automation",
    ],
    whyTitle: "Why it sells",
    whyPoints: [
      "Clear before/after workflow outcomes.",
      "Faster production path than custom AI builds.",
      "Proof across regulated and complex industries.",
      "Repeatable packages for enterprise sales teams.",
    ],
  },
  {
    kind: "aws-architecture",
    title: "AWS Conversation Architecture",
    subtitle: "Where AWS can map infrastructure value into the OEM motion",
    layers: [
      { title: "Enterprise Channels", body: "AAI sales, implementation partners, vertical solution teams, and customer success." },
      {
        title: "Partner-Branded AI Experience",
        body: "White-labeled copilots, RAG apps, dashboards, workflow consoles, and admin tools.",
      },
      {
        title: "Odin AI Automation Layer",
        body: "Agents, knowledge base, automator, integrations, permissions, prompts, evaluation, observability.",
      },
      {
        title: "AWS Foundation",
        body: "Compute, storage, security, networking, AI services, databases, and enterprise deployment patterns.",
      },
    ],
    takeaway:
      "AWS takeaway: Odin helps translate cloud infrastructure into partner-owned AI applications with measurable enterprise outcomes.",
  },
  {
    kind: "proof-portfolio",
    title: "Proof Portfolio From Real Launches",
    subtitle: "Public Odin proof points that support the OEM partner story",
    metrics: [
      { value: "200+", label: "enterprise deployments referenced" },
      { value: "1.1M+", label: "human hours saved" },
      { value: "30 days", label: "accelerator delivery path" },
    ],
    launchCount: "8",
    launchLabel: "representative public launches",
    customers: ["Airtel", "Masin", "Washington Post", "KPMG", "RRD", "Afirme", "SoftBank", "Eletrobras"],
    sourcePrimary: "Source for use-case metrics: https://getodin.ai/accelerator-growth/",
    sourceSecondary: "Source: getodin.ai/accelerator-growth",
  },
  {
    kind: "case-study",
    title: "Airtel: Finance Reporting Automated",
    vertical: "Telecom",
    proofPointLabel: "PROOF POINT",
    heroValue: "7.5K+ hrs",
    heroLabel: "annual hours saved",
    flow: "Days -> Minutes",
    outcomeHeading: "Outcome",
    outcomeBody:
      "A 16-person, 5-day finance reporting effort was reduced to under 30 seconds, standardizing cross-unit reporting and freeing analyst capacity.",
    stats: [
      { value: "95%", label: "faster turnaround" },
      { value: "16", label: "analysts freed" },
      { value: "150+", label: "unique reports" },
      { value: "<30 sec", label: "report generation" },
    ],
    capabilitiesHeading: "Odin capabilities demonstrated",
    capabilities: [
      "ERP data connected",
      "Finance workflows standardized",
      "Cross-unit reporting unified",
      "Always-on report generation",
    ],
    source: "Source: getodin.ai/accelerator-growth",
  },
  {
    kind: "case-study",
    title: "Masin: Contract Review Transformed",
    vertical: "Legal Tech",
    proofPointLabel: "PROOF POINT",
    heroValue: "$324K+",
    heroLabel: "annual labor savings",
    flow: "Intake -> Review -> Queue",
    outcomeHeading: "Outcome",
    outcomeBody:
      "Contract intake and review cycles moved from 5 days to under 1 hour, recovering billable capacity and driving fast user adoption.",
    stats: [
      { value: "5 days", label: "to under 1 hour" },
      { value: "30%", label: "faster reviews" },
      { value: "2,160 hrs", label: "billable hours recovered" },
      { value: "92%", label: "30-day adoption" },
    ],
    capabilitiesHeading: "Odin capabilities demonstrated",
    capabilities: [
      "Automated contract intake",
      "Agent-led clause review",
      "Review queue prioritization",
      "Billable-hours recovery",
    ],
    source: "Source: getodin.ai/accelerator-growth",
  },
  {
    kind: "case-study",
    title: "Washington Post: From Content Chaos to Structured Clarity",
    vertical: "Media and Publishing",
    proofPointLabel: "PROOF POINT",
    heroValue: "$4.4M",
    heroLabel: "total value unlocked",
    flow: "Siloed -> Unified",
    outcomeHeading: "Outcome",
    outcomeBody:
      "Ads, Customer Care, Finance, and HR workflows were unified with Odin-powered data intelligence across previously siloed operations.",
    stats: [
      { value: "99%", label: "data validation" },
      { value: "11.2K+ hrs", label: "annual hours saved" },
      { value: "<2%", label: "uncategorized items" },
      { value: "4", label: "departments unified" },
    ],
    capabilitiesHeading: "Odin capabilities demonstrated",
    capabilities: [
      "Multi-agent orchestration",
      "Cross-team workflows",
      "Always-on reporting",
      "Structured operational clarity",
    ],
    source: "Source: getodin.ai/accelerator-growth",
  },
  {
    kind: "case-study",
    title: "KPMG: Automated Data Intelligence at Enterprise Scale",
    vertical: "Professional Services",
    proofPointLabel: "PROOF POINT",
    heroValue: "10K+ hrs",
    heroLabel: "annual effort saved",
    flow: "Unstructured -> Structured -> Instant",
    outcomeHeading: "Outcome",
    outcomeBody:
      "Unstructured data processing was automated at enterprise scale with fast response times, strong accuracy, and lower cost per task.",
    stats: [
      { value: "<2 sec", label: "response time" },
      { value: "15K+", label: "tasks automated" },
      { value: "94%", label: "output accuracy" },
      { value: "87%", label: "cost reduction per task" },
    ],
    capabilitiesHeading: "Odin capabilities demonstrated",
    capabilities: [
      "Unstructured-to-structured pipeline",
      "Enterprise SLA support",
      "High-volume task automation",
      "Accuracy and response tracking",
    ],
    source: "Source: getodin.ai/accelerator-growth",
  },
  {
    kind: "case-study",
    title: "RRD: PR to PO Creation Automated",
    vertical: "Business Services",
    proofPointLabel: "PROOF POINT",
    heroValue: "8K+ hrs",
    heroLabel: "CSR hours saved",
    flow: "Email -> PO",
    outcomeHeading: "Outcome",
    outcomeBody:
      "Release-order intake from emails and attachments was automated, with validation and exception handling routed through a Co-Pilot review UI.",
    stats: [
      { value: "70%", label: "manual touchpoints reduced" },
      { value: "95%+", label: "order validation" },
      { value: "3+", label: "document formats" },
      { value: "24/7", label: "email intake" },
    ],
    capabilitiesHeading: "Odin capabilities demonstrated",
    capabilities: [
      "Email intake classification",
      "Attachment extraction",
      "Order data validation",
      "CSR Co-Pilot review",
    ],
    source: "Source: getodin.ai/accelerator-growth",
  },
  {
    kind: "case-study",
    title: "Afirme: Document Intelligence at Near-Zero Error",
    vertical: "Financial Services",
    proofPointLabel: "PROOF POINT",
    heroValue: "$22M+",
    heroLabel: "total cost savings",
    flow: "Extract -> Score -> Analyze",
    outcomeHeading: "Outcome",
    outcomeBody:
      "Document extraction and risk scoring scaled across high-volume financial workflows and more than 30 locations.",
    stats: [
      { value: "<$0.01", label: "cost per file" },
      { value: "1M+", label: "files processed" },
      { value: "<0.1%", label: "document error rate" },
      { value: "95%", label: "faster processing" },
    ],
    capabilitiesHeading: "Odin capabilities demonstrated",
    capabilities: [
      "OCR and extraction",
      "Risk scoring",
      "Pattern recognition at scale",
      "30+ location support",
    ],
    source: "Source: getodin.ai/accelerator-growth",
  },
  {
    kind: "case-study",
    title: "SoftBank: Multi-Agent Operations Across Departments",
    vertical: "Investment",
    proofPointLabel: "PROOF POINT",
    heroValue: "10K+ hrs",
    heroLabel: "human hours saved",
    flow: "Siloed -> Orchestrated",
    outcomeHeading: "Outcome",
    outcomeBody:
      "Multiple Odin agents were orchestrated across teams to automate recurring analysis, reporting, and operational workflows.",
    stats: [
      { value: "250+", label: "workflows mapped" },
      { value: "38+", label: "recurring workflows automated" },
      { value: "80%", label: "manual reporting reduced" },
      { value: "Live", label: "operational visibility" },
    ],
    capabilitiesHeading: "Odin capabilities demonstrated",
    capabilities: [
      "Workflow discovery mapping",
      "Cross-team execution",
      "Agentic reporting operations",
      "Department-level visibility",
    ],
    source: "Source: getodin.ai/accelerator-growth",
  },
  {
    kind: "case-study",
    title: "Eletrobras: Enterprise Agents for Energy Operations",
    vertical: "Energy",
    proofPointLabel: "PROOF POINT",
    heroValue: "12K+ hrs",
    heroLabel: "human hours saved",
    flow: "Manual -> Automated",
    outcomeHeading: "Outcome",
    outcomeBody:
      "Cross-department energy operations were automated across asset data, field workflows, and exception handling.",
    stats: [
      { value: "500K+", label: "asset records processed" },
      { value: "40+", label: "workflows automated" },
      { value: "75%", label: "manual review reduced" },
      { value: "95%+", label: "exceptions flagged" },
    ],
    capabilitiesHeading: "Odin capabilities demonstrated",
    capabilities: [
      "Asset data intelligence",
      "Field operations workflows",
      "Exception handling automation",
      "Cross-department operating model",
    ],
    source: "Source: getodin.ai/accelerator-growth",
  },
  {
    kind: "why-aws",
    title: "Why This Matters for AWS",
    subtitle: "The partner motion AWS can amplify",
    sections: [
      {
        title: "Infrastructure pull-through",
        paragraphs: [
          "AI applications create demand for secure compute, storage, networking, model access, data pipelines, and observability.",
          "Odin gives AWS a clearer path from infrastructure to business workflow outcomes.",
        ],
      },
      {
        title: "Partner repeatability",
        paragraphs: [
          "AAI-style OEM packaging can become a template for other partners and vertical solution providers.",
          "White-labeling lets partners sell outcomes without rebuilding the AI automation stack.",
        ],
      },
      {
        title: "Enterprise credibility",
        paragraphs: [
          "The use cases show material outcomes across telecom, finance, legal, media, services, investment, and energy.",
          "AWS can engage around proven deployments rather than speculative pilots.",
        ],
      },
    ],
    suggestedAsk:
      "Suggested ask: align on an AWS co-sell / partner architecture track for Odin-powered OEM offerings, starting with the AAI model as the reference story.",
    source: "Source: getodin.ai/accelerator-growth",
  },
  {
    kind: "next-steps",
    title: "Proposed Next Steps",
    subtitle: "How to move the AWS conversation forward",
    steps: [
      {
        title: "Validate AAI narrative",
        body: "Confirm exact Automation Anywhere product names, packaging, customer-facing language, and public/private proof points.",
      },
      {
        title: "Map AWS architecture",
        body: "Document preferred AWS deployment pattern, including security, data residency, model access, and monitoring.",
      },
      {
        title: "Define joint opportunity",
        body: "Select highest-fit AWS partner route: marketplace listing, co-sell, partner brief, or vertical launch campaign.",
      },
      {
        title: "Build external-ready version",
        body: "Replace draft notes with approved logos, screenshots, metrics, and customer permissions.",
      },
    ],
    goal: "Goal: turn the AAI OEM story into an AWS-ready partnership narrative backed by quantified enterprise outcomes.",
  },
];
