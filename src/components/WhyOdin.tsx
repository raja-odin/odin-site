"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const pains = [
  { title: "Too many disconnected tools",     desc: "Teams juggle 10+ apps that never talk to each other." },
  { title: "Drowning in repetitive tasks",    desc: "Hours lost to copy-pasting, filing, and manual updates every day." },
  { title: "Operations stuck at human speed", desc: "Approvals, handoffs, and workflows crawl through slow processes." },
  { title: "Knowledge scattered in silos",    desc: "SOPs, docs, and context live in places no one can actually find." },
  { title: "Teams constantly overloaded",     desc: "Headcount can't scale as fast as the business demands it to." },
];

const solutions = [
  { title: "One AI workforce connecting everything",  desc: "Agents bridge every tool seamlessly — zero integration headache." },
  { title: "Agents handle repetitive work 24/7",     desc: "Every routine task runs automatically, without any oversight." },
  { title: "Workflows execute at machine speed",     desc: "Multi-step operations finish in seconds, not days." },
  { title: "Unified knowledge every agent can use",  desc: "All your docs, SOPs, and context in one AI-ready layer." },
  { title: "Scale without adding headcount",         desc: "One platform replaces dozens of hours of manual labor each week." },
];

function PainCard({ item, i, inView }: { item: typeof pains[0]; i: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: 0.18 + i * 0.07, ease }}
      className="flex items-start gap-3 rounded-2xl bg-white/60 px-4 py-3.5"
      style={{ boxShadow: "inset 0 0 0 1px rgba(233,68,26,0.07)" }}
    >
      <div className="mt-0.5 shrink-0 h-5 w-5 rounded-full bg-[#E9441A]/10 flex items-center justify-center">
        <svg className="h-3 w-3 text-[#E9441A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </div>
      <div>
        <p className="text-[14px] font-semibold text-[#171A1F] leading-snug">{item.title}</p>
        <p className="text-[13px] text-[#55525B] mt-0.5 leading-snug">{item.desc}</p>
      </div>
    </motion.div>
  );
}

function SolutionCard({ item, i, inView }: { item: typeof solutions[0]; i: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: 0.28 + i * 0.07, ease }}
      className="flex items-start gap-3 rounded-2xl bg-white/60 px-4 py-3.5"
      style={{ boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.07)" }}
    >
      <div className="mt-0.5 shrink-0 h-5 w-5 rounded-full bg-[#7F30D9]/10 flex items-center justify-center">
        <svg className="h-3 w-3 text-[#7F30D9]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <div>
        <p className="text-[14px] font-semibold text-[#171A1F] leading-snug">{item.title}</p>
        <p className="text-[13px] text-[#55525B] mt-0.5 leading-snug">{item.desc}</p>
      </div>
    </motion.div>
  );
}

export default function WhyOdin() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="w-full bg-white py-[120px] px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1280px]">

        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label mb-5"
          >
            Why Odin
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.62, delay: 0.08, ease }}
            className="text-[clamp(2rem,4vw,48px)] font-bold tracking-[-0.03em] leading-[1.07] text-[#0a0a0a]"
          >
            Why teams{" "}
            <span className="gradient-text">choose Odin</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.16, ease }}
            className="mt-4 text-[17px] text-[#55525B] leading-relaxed"
          >
            Modern businesses are drowning in tools and manual work. Odin replaces the chaos with a single AI workforce that executes.
          </motion.p>
        </div>

        {/* Before / After grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* Without Odin */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1, ease }}
            className="rounded-[2rem] p-6"
            style={{
              background: "linear-gradient(135deg, #fffbfb, #fff6f3)",
              boxShadow: "0 10px 28px -28px rgba(233,68,26,0.18), inset 0 0 0 1px rgba(233,68,26,0.09)",
            }}
          >
            <div className="flex items-center gap-2 mb-5">
              <div className="h-7 w-7 rounded-xl bg-[#E9441A]/10 flex items-center justify-center">
                <svg className="h-4 w-4 text-[#E9441A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E9441A]/75">
                Without Odin
              </span>
            </div>
            <div className="flex flex-col gap-2.5">
              {pains.map((p, i) => <PainCard key={p.title} item={p} i={i} inView={inView} />)}
            </div>
          </motion.div>

          {/* With Odin */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.18, ease }}
            className="rounded-[2rem] p-6"
            style={{
              background: "linear-gradient(135deg, #fbf8ff, #f0eaff)",
              boxShadow: "0 10px 28px -28px rgba(127,48,217,0.28), inset 0 0 0 1px rgba(127,48,217,0.10)",
            }}
          >
            <div className="flex items-center gap-2 mb-5">
              <div className="h-7 w-7 rounded-xl bg-[#7F30D9]/10 flex items-center justify-center">
                <svg className="h-4 w-4 text-[#7F30D9]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#7F30D9]/75">
                With Odin
              </span>
            </div>
            <div className="flex flex-col gap-2.5">
              {solutions.map((s, i) => <SolutionCard key={s.title} item={s} i={i} inView={inView} />)}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
