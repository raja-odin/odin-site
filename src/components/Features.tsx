"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

function AgentVisual() {
  const tasks = [
    "Reviewing support ticket #1204",
    "Updating CRM contact record",
    "Sending follow-up email",
    "Escalating to senior agent",
  ];
  return (
    <div className="mt-6 flex flex-col gap-2">
      {tasks.map((t, i) => (
        <motion.div
          key={t}
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 + 0.3, duration: 0.4, ease }}
          className="flex items-center gap-3 rounded-xl bg-white/70 px-4 py-3"
          style={{ boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.08)" }}
        >
          <motion.span
            animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2.4, delay: i * 0.6, repeat: Infinity }}
            className="h-2 w-2 shrink-0 rounded-full bg-[#7F30D9]"
          />
          <span className="text-[12.5px] font-medium text-[#2D1B5E]">{t}</span>
          <span className="ml-auto text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
            Active
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function TableVisual() {
  const rows = [
    ["Acme Corp",  "Sarah J.", "$245K", "Closed"],
    ["Nova Ltd",   "Mark R.", "$89K",  "Active"],
    ["Prism Co",   "Lia K.",  "$312K", "Pending"],
    ["Vanta Inc",  "Chen W.", "$180K", "Review"],
  ];
  return (
    <div
      className="mt-4 rounded-xl overflow-hidden text-xs"
      style={{ boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.10)" }}
    >
      <div className="grid grid-cols-4 gap-1 px-3 py-2 bg-[#F7F3FF]/60">
        {["Company", "Owner", "Value", "Status"].map((h) => (
          <span key={h} className="text-[10px] font-bold uppercase tracking-wide text-[#7F30D9]/70">{h}</span>
        ))}
      </div>
      {rows.map((row, i) => (
        <div key={i} className="grid grid-cols-4 gap-1 px-3 py-2.5 border-t border-[rgba(127,48,217,0.05)] bg-white/80">
          {row.map((cell, j) => (
            <span
              key={j}
              className={j === 3
                ? "text-[#7F30D9] font-semibold"
                : "text-[#55525B]"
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
  const docs = ["Sales Playbook v2", "Support SOP 2026", "Onboarding Guide", "Product FAQ"];
  return (
    <div className="mt-4 flex flex-col gap-2">
      {docs.map((d) => (
        <div
          key={d}
          className="flex items-center gap-3 rounded-xl bg-white px-3.5 py-3"
          style={{ boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.07)" }}
        >
          <svg className="h-3.5 w-3.5 text-[#7F30D9] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span className="text-[12.5px] font-medium text-[#171A1F]">{d}</span>
          <span className="ml-auto text-[10px] text-[#55525B]/50">indexed</span>
        </div>
      ))}
    </div>
  );
}

function ChatVisual() {
  return (
    <div className="mt-4 flex flex-col gap-2">
      <div className="self-end rounded-2xl rounded-br-sm bg-[#7F30D9] px-3.5 py-2.5 text-[12.5px] font-medium text-white max-w-[85%]">
        How do I reset my password?
      </div>
      <div className="self-start rounded-2xl rounded-bl-sm bg-[#F3EEFF] px-3.5 py-2.5 text-[12.5px] font-medium text-[#171A1F] max-w-[90%]">
        Go to Settings → Security → Reset. You&apos;ll receive a reset link within seconds.
      </div>
      <div className="flex items-center gap-2 mt-1 px-1">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        <span className="text-[11px] text-[#55525B]/70 font-medium">Resolved without human agent</span>
      </div>
    </div>
  );
}

function AutomateVisual() {
  const steps = ["Trigger", "Process", "Action", "Complete"];
  return (
    <div className="mt-4 flex items-center gap-1.5">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-1.5 flex-1">
          <div className="flex flex-col items-center gap-1.5 flex-1">
            <motion.div
              className="h-8 w-8 rounded-full flex items-center justify-center text-[11px] font-bold mx-auto"
              style={{
                background: i === 3 ? "linear-gradient(135deg, #7F30D9, #366BFF)" : "rgba(127,48,217,0.10)",
                color: i === 3 ? "white" : "#7F30D9",
              }}
              animate={i === 3 ? { scale: [1, 1.12, 1] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {i + 1}
            </motion.div>
            <span className="text-[10px] font-semibold text-[#55525B] text-center">{s}</span>
          </div>
          {i < steps.length - 1 && (
            <div className="w-4 h-px mb-4 shrink-0" style={{ background: "linear-gradient(to right, rgba(127,48,217,0.3), rgba(54,107,255,0.3))" }} />
          )}
        </div>
      ))}
    </div>
  );
}

const integrationTools = ["Slack", "Gmail", "HubSpot", "Salesforce", "Sheets", "WhatsApp", "Jira", "Stripe"];

function IntegrationsVisual() {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {integrationTools.map((tool) => (
        <span
          key={tool}
          className="rounded-full px-3 py-1 text-[11.5px] font-semibold text-[#7F30D9]"
          style={{ background: "rgba(127,48,217,0.08)", boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.10)" }}
        >
          {tool}
        </span>
      ))}
      <span className="rounded-full px-3 py-1 text-[11.5px] font-semibold text-[#55525B]"
        style={{ background: "rgba(0,0,0,0.04)", boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.07)" }}
      >
        +132 more
      </span>
    </div>
  );
}

const features = [
  {
    label: "AI Agents",
    title: "Agents that execute real work",
    desc: "Deploy AI workers that take actions across tools, make decisions, and complete full workflows — without any human input.",
    visual: <AgentVisual />,
    big: true,
  },
  {
    label: "Smart Tables",
    title: "AI-powered structured data",
    desc: "Structured tables your agents can read, write, and act on — replacing messy spreadsheets.",
    visual: <TableVisual />,
    big: false,
  },
  {
    label: "Knowledge Base",
    title: "Unified intelligence layer",
    desc: "All your docs, SOPs, and policies — indexed and accessible to every agent you build.",
    visual: <KBVisual />,
    big: false,
  },
  {
    label: "AI Chatbots",
    title: "Conversational AI on any channel",
    desc: "Deploy chat agents on web, WhatsApp, or Slack that actually resolve issues end-to-end.",
    visual: <ChatVisual />,
    big: false,
  },
  {
    label: "Automations",
    title: "Trigger-based workflows",
    desc: "Define schedules, rules, and triggers — agents execute them precisely, around the clock.",
    visual: <AutomateVisual />,
    big: false,
  },
  {
    label: "Integrations",
    title: "140+ tool connections",
    desc: "Connect Slack, Gmail, HubSpot, Salesforce, and 140+ more with no-code setup in minutes.",
    visual: <IntegrationsVisual />,
    big: false,
  },
];

function FeatureCard({ f, i }: { f: typeof features[0]; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: i * 0.07, ease }}
      whileHover={{ y: -5, transition: { duration: 0.25, ease: "easeOut" } }}
      className="group relative flex flex-col rounded-[2rem] bg-white p-7 h-full"
      style={{
        boxShadow: "0 10px 28px -28px rgba(23,26,31,0.3), inset 0 0 0 1px rgba(127,48,217,0.07)",
      }}
    >
      {/* Hover glow overlay */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ boxShadow: "inset 0 0 0 1.5px rgba(127,48,217,0.22), 0 28px 60px -32px rgba(127,48,217,0.25)" }}
      />
      <div className="relative z-10 flex flex-col h-full">
        <span
          className="self-start rounded-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#7F30D9] mb-4"
          style={{ background: "rgba(127,48,217,0.08)" }}
        >
          {f.label}
        </span>
        <h3 className="text-[19px] font-bold tracking-[-0.022em] text-[#0a0a0a] leading-snug">
          {f.title}
        </h3>
        <p className="mt-2.5 text-[14px] text-[#55525B] leading-relaxed">{f.desc}</p>
        <div className="mt-auto">{f.visual}</div>
      </div>
    </motion.div>
  );
}

export default function Features() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [bigCard, ...smallCards] = features;
  const topRight = smallCards.slice(0, 2);
  const bottomRow = smallCards.slice(2);

  return (
    <section
      ref={ref}
      className="w-full py-[120px] px-4 sm:px-6 lg:px-10"
      style={{ background: "#f7f3ff" }}
    >
      <div className="mx-auto max-w-[1280px]">

        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label mb-5"
          >
            The Platform
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.62, delay: 0.08, ease }}
            className="text-[clamp(2rem,4vw,48px)] font-bold tracking-[-0.03em] leading-[1.07] text-[#0a0a0a]"
          >
            Everything you need to{" "}
            <span className="gradient-text">run your AI workforce</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.16, ease }}
            className="mt-4 text-[17px] text-[#55525B] leading-relaxed"
          >
            One platform. Every tool your agents need to execute real business operations.
          </motion.p>
        </div>

        {/* Bento — Row 1: hero card + 2 stacked */}
        <div className="grid grid-cols-12 gap-5 mb-5">
          <div className="col-span-12 lg:col-span-7 min-h-[460px]">
            <FeatureCard f={bigCard} i={0} />
          </div>
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-5">
            {topRight.map((f, i) => (
              <div key={f.label} className="flex-1">
                <FeatureCard f={f} i={i + 1} />
              </div>
            ))}
          </div>
        </div>

        {/* Bento — Row 2: three equal cards */}
        <div className="grid grid-cols-12 gap-5">
          {bottomRow.map((f, i) => (
            <div key={f.label} className="col-span-12 md:col-span-4">
              <FeatureCard f={f} i={i + 3} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
