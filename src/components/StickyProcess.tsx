"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const frames = [
  {
    id: 0, step: "01",
    label: "Connect Everything",
    headline: "Connect your tools, data, and workflows",
    copy: "Bring Slack, Gmail, CRM, ERP, Sheets, databases, and internal tools into one AI-ready layer.",
    bullets: ["40+ integrations out of the box", "OAuth & API key connections", "Real-time sync"],
    visual: "connect",
  },
  {
    id: 1, step: "02",
    label: "Understand Your Business",
    headline: "Train Odin on your internal knowledge",
    copy: "Use SOPs, docs, tickets, policies, product info, and historical data to build an intelligent foundation.",
    bullets: ["Any file format supported", "Automatic context indexing", "Continuous learning"],
    visual: "understand",
  },
  {
    id: 2, step: "03",
    label: "Launch AI Employees",
    headline: "Deploy AI agents that execute real work",
    copy: "Create AI workers for sales, HR, support, operations, and internal teams — each purpose-built.",
    bullets: ["Role-based agents", "No-code configuration", "Deploy in minutes"],
    visual: "launch",
  },
  {
    id: 3, step: "04",
    label: "Automate at Scale",
    headline: "Run workflows 24/7 without bottlenecks",
    copy: "Tasks move automatically across systems with approvals, triggers, and actions — continuously.",
    bullets: ["Human-in-the-loop approvals", "Conditional logic & branching", "Error recovery built in"],
    visual: "automate",
  },
  {
    id: 4, step: "05",
    label: "Measure Results",
    headline: "Track speed, output, and business impact",
    copy: "Monitor efficiency, completions, savings, and growth in real time across every AI agent.",
    bullets: ["Live dashboards", "Custom KPI tracking", "ROI reporting"],
    visual: "measure",
  },
];

const easing = [0.22, 1, 0.36, 1] as [number, number, number, number];

/* ─── Visual panels ──────────────────────────────────────────────────────── */

function ConnectVisual() {
  const icons = ["Slack", "Gmail", "CRM", "ERP", "Sheets", "DB"];
  return (
    <div className="flex items-center justify-center h-full w-full">
      <div className="relative w-56 h-56">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <div
              className="relative z-10 h-14 w-14 rounded-2xl flex items-center justify-center text-white font-black text-base"
              style={{ background: "linear-gradient(135deg, #366BFF, #6A4DE9, #7F30D9)", boxShadow: "0 8px 28px -8px rgba(127,48,217,0.5)" }}
            >O</div>
            <div className="absolute inset-0 rounded-2xl blur-xl scale-150" style={{ background: "rgba(127,48,217,0.15)" }} />
          </div>
        </div>
        {icons.map((name, i) => {
          const angle = (i / icons.length) * 360;
          const rad = (angle * Math.PI) / 180;
          const r = 96;
          const x = Math.cos(rad) * r, y = Math.sin(rad) * r;
          return (
            <motion.div
              key={name}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.09, ease: easing }}
              className="absolute top-1/2 left-1/2"
              style={{ marginLeft: x - 20, marginTop: y - 20 }}
            >
              <div
                className="h-10 w-10 rounded-xl flex items-center justify-center text-[10px] font-bold text-[#7F30D9]"
                style={{
                  background: "linear-gradient(135deg, #ffffff 0%, #fbf8ff 58%, #f3f8ff 100%)",
                  boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.1), 0 4px 12px -4px rgba(127,48,217,0.15)",
                }}
              >{name}</div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function UnderstandVisual() {
  const items = ["SOPs", "Tickets", "Policies", "Docs", "Data"];
  return (
    <div className="flex items-center justify-center h-full w-full">
      <div className="flex flex-col gap-2.5 w-52">
        {items.map((name, i) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: i * 0.1, ease: easing }}
            className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-[#171A1F]"
            style={{
              background: "linear-gradient(135deg, #ffffff 0%, #fbf8ff 58%, #f3f8ff 100%)",
              boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.08)",
            }}
          >
            <svg className="h-4 w-4 text-[#7F30D9] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            {name}
          </motion.div>
        ))}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6, ease: easing }}
          className="mt-2 flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold"
          style={{
            background: "rgba(127,48,217,0.08)",
            color: "#7F30D9",
          }}
        >
          <span className="h-2 w-2 rounded-full bg-[#7F30D9] animate-pulse" />
          Intelligence Core Ready
        </motion.div>
      </div>
    </div>
  );
}

function LaunchVisual() {
  const agents = ["Sales Agent", "HR Agent", "Support Agent", "Ops Agent"];
  return (
    <div className="flex items-center justify-center h-full w-full">
      <div className="flex flex-col items-center gap-4">
        <div
          className="h-12 w-12 rounded-2xl flex items-center justify-center text-white font-black"
          style={{ background: "linear-gradient(135deg, #366BFF, #6A4DE9, #7F30D9)", boxShadow: "0 8px 24px -8px rgba(127,48,217,0.4)" }}
        >O</div>
        <div className="grid grid-cols-2 gap-3">
          {agents.map((a, i) => (
            <motion.div
              key={a}
              initial={{ opacity: 0, scale: 0.6, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.12 + 0.25, ease: easing }}
              className="flex items-center gap-2 rounded-2xl px-4 py-3 text-xs font-semibold text-[#171A1F] whitespace-nowrap"
              style={{
                background: "linear-gradient(135deg, #ffffff 0%, #fbf8ff 58%, #f3f8ff 100%)",
                boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.08)",
              }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              {a}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AutomateVisual() {
  const pipeline = ["Request", "Process", "Action", "Complete"];
  return (
    <div className="flex items-center justify-center h-full w-full">
      <div className="flex flex-col items-center gap-0">
        {pipeline.map((name, i) => (
          <div key={name} className="flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, x: i % 2 === 0 ? -28 : 28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: i * 0.18, ease: easing }}
              className="flex items-center gap-3 rounded-2xl px-6 py-3.5 text-sm font-semibold text-[#171A1F]"
              style={{
                background: "linear-gradient(135deg, #ffffff 0%, #fbf8ff 58%, #f3f8ff 100%)",
                boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.08)",
              }}
            >
              <motion.span
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 1.8, delay: i * 0.3, repeat: Infinity }}
                className="h-2.5 w-2.5 rounded-full bg-[#7F30D9]"
              />
              {name}
            </motion.div>
            {i < pipeline.length - 1 && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 24, opacity: 1 }}
                transition={{ duration: 0.35, delay: i * 0.18 + 0.2 }}
                className="w-px"
                style={{ background: "linear-gradient(to bottom, rgba(127,48,217,0.35), rgba(127,48,217,0.1))" }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function MeasureVisual() {
  const metrics = [
    { label: "Tasks Completed", value: "94%" },
    { label: "Time Saved",      value: "68 hrs/wk" },
    { label: "Response Time",   value: "↓ 84%" },
    { label: "Cost Reduction",  value: "$42k/mo" },
  ];
  return (
    <div className="flex items-center justify-center h-full w-full">
      <div className="grid grid-cols-2 gap-3 w-64">
        {metrics.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: i * 0.12, ease: easing }}
            className="flex flex-col gap-1 rounded-2xl p-4"
            style={{
              background: "linear-gradient(135deg, #ffffff 0%, #fbf8ff 58%, #f3f8ff 100%)",
              boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.08)",
            }}
          >
            <span className="text-[10px] font-semibold text-[#55525B] leading-tight">{m.label}</span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: i * 0.12 + 0.3 }}
              className="text-xl font-black text-[#7F30D9]"
            >{m.value}</motion.span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const visuals: Record<string, React.ReactNode> = {
  connect:    <ConnectVisual />,
  understand: <UnderstandVisual />,
  launch:     <LaunchVisual />,
  automate:   <AutomateVisual />,
  measure:    <MeasureVisual />,
};

/* ─── Section ────────────────────────────────────────────────────────────── */
export default function StickyProcess() {
  const [active, setActive]   = useState(0);
  const sectionRef            = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect    = el.getBoundingClientRect();
      const scrolled = -rect.top;
      const total    = rect.height - window.innerHeight;
      const progress = Math.max(0, Math.min(1, scrolled / total));
      setActive(Math.min(frames.length - 1, Math.floor(progress * frames.length)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToFrame = (i: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const total    = el.getBoundingClientRect().height - window.innerHeight;
    const progress = i / frames.length;
    window.scrollTo({ top: el.offsetTop + progress * total, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: `${frames.length * 180 + 100}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden" style={{ background: "linear-gradient(135deg, #ffffff 0%, #f7f3ff 45%, #edf6ff 100%)" }}>

        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[800px] opacity-50"
            style={{ background: "radial-gradient(ellipse, rgba(127,48,217,0.07) 0%, transparent 70%)" }}
          />
        </div>

        <div className="relative h-full mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10 flex flex-col justify-center">

          {/* Section header */}
          <div className="text-center mb-12 md:mb-16">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="section-label mb-4"
            >
              How Odin Works
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.08, ease: easing }}
              className="text-[clamp(1.8rem,3.8vw,44px)] font-bold leading-tight tracking-[-0.025em] text-[#0a0a0a]"
            >
              From disconnected tools to{" "}
              <span className="gradient-text">autonomous execution</span>
            </motion.h2>
          </div>

          {/* Main two-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_460px] gap-10 lg:gap-16 items-center">

            {/* Left — text */}
            <div className="flex gap-6 items-start">
              {/* Progress bar */}
              <div className="hidden md:flex flex-col items-center gap-2 pt-0.5 flex-shrink-0">
                {frames.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => scrollToFrame(i)}
                    className={`progress-dot ${active === i ? "active" : ""}`}
                    aria-label={`Step ${i + 1}`}
                  />
                ))}
              </div>

              {/* Text panel */}
              <div className="flex-1 min-w-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -22 }}
                    transition={{ duration: 0.4, ease: easing }}
                    className="flex flex-col gap-4"
                  >
                    <div className="flex items-center gap-2">
                      <div className="step-badge">{frames[active].step}</div>
                      <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#7F30D9]/60">
                        {frames[active].label}
                      </span>
                    </div>

                    <h3 className="text-[clamp(1.5rem,3vw,36px)] font-bold leading-tight tracking-[-0.02em] text-[#0a0a0a]">
                      {frames[active].headline}
                    </h3>

                    <p className="text-[17px] text-[#55525B] leading-relaxed max-w-[480px]">
                      {frames[active].copy}
                    </p>

                    <div className="flex flex-col gap-2 mt-1">
                      {frames[active].bullets.map((b) => (
                        <div key={b} className="flex items-center gap-2.5">
                          <svg className="h-4 w-4 text-[#7F30D9] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-sm text-[#55525B]">{b}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Mobile progress dots */}
                <div className="flex md:hidden gap-1.5 mt-8">
                  {frames.map((_, i) => (
                    <div
                      key={i}
                      className="h-1 rounded-full transition-all duration-350"
                      style={{
                        width: active === i ? 28 : 14,
                        background: active === i ? "#7F30D9" : "rgba(127,48,217,0.2)",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right — visual card */}
            <div className="hidden lg:block">
              <div
                className="relative h-[360px] w-full rounded-[2rem] overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, #ffffff 0%, #fbf8ff 58%, #f3f8ff 100%)",
                  boxShadow: "0 24px 70px -42px rgba(127,48,217,0.2), inset 0 0 0 1px rgba(127,48,217,0.06)",
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.04 }}
                    transition={{ duration: 0.4, ease: easing }}
                    className="absolute inset-0"
                  >
                    {visuals[frames[active].visual]}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
