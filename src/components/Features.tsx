"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BrandLogoFrame, BrandName } from "./BrandIcons";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

function AgentVisual() {
  const tasks = [
    "Reviewing support ticket #1204",
    "Updating CRM contact record",
    "Sending follow-up email",
  ];
  return (
    <div className="flex flex-col gap-1.5">
      {tasks.map((t, i) => (
        <motion.div
          key={t}
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 + 0.15, duration: 0.35, ease }}
          className="flex items-center gap-2.5 rounded-lg bg-white/80 px-3 py-2"
          style={{ boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.07)" }}
        >
          <motion.span
            animate={{ scale: [1, 1.4, 1], opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 2.2, delay: i * 0.45, repeat: Infinity }}
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#7F30D9]"
          />
          <span className="text-[11.5px] font-medium leading-snug text-[#2D1B5E]">{t}</span>
          <span className="ml-auto shrink-0 text-[9px] font-semibold uppercase tracking-wide text-emerald-600 bg-emerald-50/90 px-1.5 py-0.5 rounded-full">
            Active
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function TableVisual() {
  const rows = [
    ["Acme Corp", "Sarah J.", "$245K", "Closed"],
    ["Nova Ltd", "Mark R.", "$89K", "Active"],
    ["Prism Co", "Lia K.", "$312K", "Pending"],
  ];
  return (
    <div
      className="rounded-lg overflow-hidden text-[10.5px] leading-tight"
      style={{ boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.09)" }}
    >
      <div className="grid grid-cols-4 gap-0.5 px-2 py-1.5 bg-[#F7F3FF]/70">
        {["Company", "Owner", "Value", "Status"].map((h) => (
          <span key={h} className="truncate text-[9px] font-semibold uppercase tracking-[0.14em] text-[#7F30D9]/65">
            {h}
          </span>
        ))}
      </div>
      {rows.map((row, i) => (
        <div
          key={i}
          className="grid grid-cols-4 gap-0.5 px-2 py-2 border-t border-[rgba(127,48,217,0.06)] bg-white/85"
        >
          {row.map((cell, j) => (
            <span
              key={j}
              className={
                j === 3 ? "text-[#7F30D9] font-semibold truncate" : "text-[#55525B] truncate"
              }
            >
              {cell}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function KBVisual() {
  const docs = ["Sales Playbook v2", "Support SOP 2026", "Onboarding Guide"];
  return (
    <div className="flex flex-col gap-1.5">
      {docs.map((d) => (
        <div
          key={d}
          className="flex items-center gap-2.5 rounded-lg bg-white/90 px-3 py-2"
          style={{ boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.06)" }}
        >
          <svg className="h-3 w-3 text-[#7F30D9] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <span className="text-[11.5px] font-medium text-[#171A1F] truncate">{d}</span>
          <span className="ml-auto shrink-0 text-[9px] text-[#55525B]/45">indexed</span>
        </div>
      ))}
    </div>
  );
}

function ChatVisual() {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="self-end rounded-xl rounded-br-md bg-[#7F30D9] px-3 py-2 text-[11px] font-medium text-white max-w-[92%] leading-snug">
        How do I reset my password?
      </div>
      <div className="self-start rounded-xl rounded-bl-md bg-[#F3EEFF] px-3 py-2 text-[11px] font-medium text-[#171A1F] max-w-[92%] leading-snug">
        Settings → Security → Reset. Link arrives in seconds.
      </div>
      <div className="flex items-center gap-1.5 pt-0.5">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
        <span className="text-[10px] text-[#55525B]/65 font-medium leading-tight">
          Resolved without a human agent
        </span>
      </div>
    </div>
  );
}

function AutomateVisual() {
  const steps = ["Trigger", "Process", "Action", "Done"];
  return (
    <div className="flex items-stretch gap-1">
      {steps.map((s, i) => (
        <div key={s} className="flex min-w-0 flex-1 items-center gap-0.5">
          <div className="flex min-w-0 flex-1 flex-col items-center gap-1">
            <motion.div
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold"
              style={{
                background: i === 3 ? "linear-gradient(135deg, #7F30D9, #366BFF)" : "rgba(127,48,217,0.10)",
                color: i === 3 ? "white" : "#7F30D9",
              }}
              animate={i === 3 ? { scale: [1, 1.08, 1] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {i + 1}
            </motion.div>
            <span className="w-full truncate text-center text-[9px] font-semibold text-[#55525B]">{s}</span>
          </div>
          {i < steps.length - 1 && (
            <div
              className="mb-3 h-px w-2 shrink-0 self-center"
              style={{
                background: "linear-gradient(to right, rgba(127,48,217,0.25), rgba(54,107,255,0.25))",
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

const integrationTools: BrandName[] = ["slack", "gmail", "hubspot", "salesforce", "sheets", "whatsapp"];

function IntegrationsVisual() {
  return (
    <div className="flex flex-wrap gap-2">
      {integrationTools.map((tool) => (
        <BrandLogoFrame
          key={tool}
          name={tool}
          size={34}
        />
      ))}
      <span
        className="inline-flex h-[34px] items-center rounded-2xl px-3 text-[10px] font-semibold text-[#55525B]"
        style={{
          background: "rgba(255,255,255,0.88)",
          boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.08)",
        }}
      >
        +134 more
      </span>
    </div>
  );
}

const features = [
  {
    label: "AI Agents",
    title: "Agents that execute real work",
    desc: "Deploy AI workers that take actions across tools, make decisions, and complete full workflows — without constant human input.",
    visual: <AgentVisual />,
  },
  {
    label: "Smart Tables",
    title: "AI-powered structured data",
    desc: "Structured tables your agents can read, write, and act on — replacing messy spreadsheets.",
    visual: <TableVisual />,
  },
  {
    label: "Knowledge Base",
    title: "Unified intelligence layer",
    desc: "All your docs, SOPs, and policies — indexed and accessible to every agent you build.",
    visual: <KBVisual />,
  },
  {
    label: "AI Chatbots",
    title: "Conversational AI on any channel",
    desc: "Deploy chat agents on web, WhatsApp, or Slack that actually resolve issues end-to-end.",
    visual: <ChatVisual />,
  },
  {
    label: "Automations",
    title: "Trigger-based workflows",
    desc: "Define schedules, rules, and triggers — agents execute them precisely, around the clock.",
    visual: <AutomateVisual />,
  },
  {
    label: "Integrations",
    title: "140+ tool connections",
    desc: "Connect Slack, Gmail, HubSpot, Salesforce, and 140+ more with no-code setup in minutes.",
    visual: <IntegrationsVisual />,
  },
];

function FeatureCard({ f, i }: { f: (typeof features)[0]; i: number }) {
  const n = String(i + 1).padStart(2, "0");
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.55, delay: i * 0.06, ease }}
      whileHover={{ y: -4, transition: { duration: 0.22, ease: "easeOut" } }}
      className="group relative flex h-full min-h-0 flex-col rounded-2xl bg-white/95 p-6 sm:p-7 shadow-[0_12px_40px_-28px_rgba(23,26,31,0.28)] ring-1 ring-[rgba(127,48,217,0.08)] transition-shadow duration-300 hover:shadow-[0_20px_50px_-24px_rgba(127,48,217,0.22)] hover:ring-[rgba(127,48,217,0.14)]"
    >
      <div className="pointer-events-none absolute inset-px rounded-[15px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-br from-[rgba(127,48,217,0.06)] via-transparent to-[rgba(54,107,255,0.05)]" />

      <div className="relative z-10 flex min-h-[420px] flex-col sm:min-h-[440px]">
        <div className="mb-4 flex items-start justify-between gap-3">
          <span
            className="rounded-lg px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7F30D9]"
            style={{ background: "rgba(127,48,217,0.09)" }}
          >
            {f.label}
          </span>
          <span className="font-mono text-[11px] font-semibold tabular-nums text-[#55525B]/35">{n}</span>
        </div>

        <h3 className="type-card-title">
          {f.title}
        </h3>
        <p className="mt-2 min-h-[4.25rem] type-card-copy">
          {f.desc}
        </p>

        {/* Fixed visual well — same footprint on every card */}
        <div className="mt-5 flex min-h-[200px] flex-1 flex-col rounded-xl bg-gradient-to-b from-[#faf8ff] to-[#f3edff]/80 p-4 ring-1 ring-inset ring-[rgba(127,48,217,0.06)]">
          <div className="flex flex-1 flex-col justify-center">{f.visual}</div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Features() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="w-full px-4 py-[100px] sm:px-6 sm:py-[120px] lg:px-10"
      style={{ background: "#f7f3ff" }}
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label mb-4 sm:mb-5"
          >
            The Platform
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.58, delay: 0.06, ease }}
            className="type-section-title text-[#171A1F]"
          >
            Everything you need to{" "}
            <span className="gradient-text">run your AI workforce</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.14, ease }}
            className="mt-3 type-section-copy sm:mt-4"
          >
            One platform. Every tool your agents need to execute real business operations.
          </motion.p>
        </div>

        <div className="grid auto-rows-fr gap-5 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((f, i) => (
            <FeatureCard key={f.label} f={f} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
