"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

type TabKey = "sales" | "hr" | "support" | "operations" | "it";

const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  {
    key: "sales",
    label: "Sales",
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    key: "hr",
    label: "HR",
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    key: "support",
    label: "Support",
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    key: "operations",
    label: "Operations",
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    ),
  },
  {
    key: "it",
    label: "IT",
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
      </svg>
    ),
  },
];

const content: Record<TabKey, {
  heading: string;
  desc: string;
  metric: string;
  metricLabel: string;
  outcomes: string[];
  workflow: string[];
}> = {
  sales: {
    heading: "Turn every lead into qualified pipeline",
    desc: "AI agents follow up instantly, qualify prospects, update your CRM, and route hot leads to your team — without your reps lifting a finger.",
    metric: "3×",
    metricLabel: "Faster lead response",
    outcomes: [
      "3× faster lead response time",
      "40% more qualified opportunities",
      "24/7 automated follow-up sequences",
    ],
    workflow: ["Lead received", "AI qualifies", "CRM updated", "Rep notified"],
  },
  hr: {
    heading: "Automate hiring and onboarding end-to-end",
    desc: "From screening applications to day-one setup, Odin handles every HR workflow so your team can focus on people, not paperwork.",
    metric: "60%",
    metricLabel: "Faster onboarding",
    outcomes: [
      "60% faster onboarding process",
      "Zero manual data entry",
      "Consistent employee experience at scale",
    ],
    workflow: ["Application in", "AI screens", "Interview booked", "Offer sent"],
  },
  support: {
    heading: "Resolve tickets before humans are needed",
    desc: "AI agents triage, respond, and escalate support requests with full context — achieving resolution rates no human team can match alone.",
    metric: "80%",
    metricLabel: "Tickets auto-resolved",
    outcomes: [
      "80% of tickets auto-resolved",
      "3× faster average response time",
      "CSAT scores consistently improved",
    ],
    workflow: ["Ticket received", "AI triages", "Response sent", "Escalate (rare)"],
  },
  operations: {
    heading: "Keep operations moving around the clock",
    desc: "Automate approvals, reporting, and cross-team coordination. Odin ensures no operation gets bottlenecked by human availability.",
    metric: "70%",
    metricLabel: "Fewer manual tasks",
    outcomes: [
      "70% reduction in manual operational tasks",
      "Real-time visibility across all workflows",
      "Zero dropped handoffs between teams",
    ],
    workflow: ["Request in", "Auto-approved", "Systems synced", "Teams notified"],
  },
  it: {
    heading: "Automate IT ops and internal service requests",
    desc: "From access provisioning to helpdesk tickets, Odin handles the IT workflows your team hates doing manually — instantly and accurately.",
    metric: "85%",
    metricLabel: "Requests automated",
    outcomes: [
      "85% of IT requests fully automated",
      "Instant access provisioning",
      "Complete audit trail maintained",
    ],
    workflow: ["Request filed", "Identity verified", "Access granted", "Logged & closed"],
  },
};

function WorkflowDiagram({ steps }: { steps: string[] }) {
  return (
    <div className="flex flex-col gap-0">
      {steps.map((step, i) => (
        <div key={step} className="flex items-start gap-3">
          <div className="flex flex-col items-center">
            <div
              className="h-8 w-8 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0"
              style={{
                background: i === steps.length - 1
                  ? "linear-gradient(135deg, #7F30D9, #366BFF)"
                  : "rgba(127,48,217,0.10)",
                color: i === steps.length - 1 ? "white" : "#7F30D9",
              }}
            >
              {i + 1}
            </div>
            {i < steps.length - 1 && (
              <div className="w-px flex-1 my-1.5 min-h-[20px]" style={{ background: "linear-gradient(to bottom, rgba(127,48,217,0.3), rgba(127,48,217,0.05))" }} />
            )}
          </div>
          <div className="pb-4">
            <span className="text-[13.5px] font-semibold text-[#171A1F]">{step}</span>
            {i === 0 && <span className="ml-2 text-[11px] text-[#55525B]/60">→ Odin picks it up</span>}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function UseCases() {
  const [active, setActive] = useState<TabKey>("sales");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const c = content[active];

  return (
    <section ref={ref} className="w-full bg-white py-[120px] px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1280px]">

        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label mb-5"
          >
            Use Cases
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.62, delay: 0.08, ease }}
            className="text-[clamp(2rem,4vw,48px)] font-bold tracking-[-0.03em] leading-[1.07] text-[#0a0a0a]"
          >
            Odin works across{" "}
            <span className="gradient-text">your entire org</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.16, ease }}
            className="mt-4 text-[17px] text-[#55525B] leading-relaxed"
          >
            From sales to IT, Odin deploys AI agents that execute real work across every department.
          </motion.p>
        </div>

        {/* Tab nav */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.22, ease }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActive(tab.key)}
              className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-[13.5px] font-semibold transition-all duration-200 ${
                active === tab.key
                  ? "tab-active"
                  : "text-[#55525B] hover:bg-[rgba(127,48,217,0.05)] hover:text-[#7F30D9]"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.38, ease }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {/* Left: description */}
            <div
              className="rounded-[2rem] p-8"
              style={{
                background: "linear-gradient(135deg, #fbf8ff, #f3eeff)",
                boxShadow: "0 10px 28px -28px rgba(127,48,217,0.22), inset 0 0 0 1px rgba(127,48,217,0.09)",
              }}
            >
              {/* Big metric */}
              <div className="mb-6 inline-flex flex-col">
                <span className="text-[clamp(2.4rem,5vw,3.8rem)] font-black tracking-[-0.05em] leading-none gradient-text">
                  {c.metric}
                </span>
                <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7F30D9]/60 mt-1">
                  {c.metricLabel}
                </span>
              </div>

              <h3 className="text-[22px] font-bold tracking-[-0.025em] text-[#0a0a0a] leading-snug mb-3">
                {c.heading}
              </h3>
              <p className="text-[15px] text-[#55525B] leading-relaxed mb-6">{c.desc}</p>

              <div className="flex flex-col gap-2.5">
                {c.outcomes.map((o) => (
                  <div key={o} className="flex items-center gap-2.5">
                    <div className="h-5 w-5 rounded-full bg-[#7F30D9]/10 flex items-center justify-center shrink-0">
                      <svg className="h-3 w-3 text-[#7F30D9]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-[14px] font-medium text-[#171A1F]">{o}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <a href="#" className="btn-primary inline-flex min-w-[200px]">
                  See {tabs.find((t) => t.key === active)?.label} agents
                  <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Right: workflow diagram */}
            <div
              className="rounded-[2rem] p-8 flex flex-col"
              style={{
                background: "white",
                boxShadow: "0 10px 28px -28px rgba(23,26,31,0.3), inset 0 0 0 1px rgba(127,48,217,0.07)",
              }}
            >
              <p className="section-label mb-6">Workflow</p>
              <WorkflowDiagram steps={c.workflow} />

              <div
                className="mt-auto rounded-2xl p-4 flex items-center gap-3"
                style={{ background: "rgba(127,48,217,0.05)", boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.08)" }}
              >
                <motion.span
                  animate={{ scale: [1, 1.4, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="h-2.5 w-2.5 rounded-full bg-emerald-500 shrink-0"
                />
                <span className="text-[13px] font-semibold text-[#171A1F]">
                  Odin agent running — 0 human touches needed
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
