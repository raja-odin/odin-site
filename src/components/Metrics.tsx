"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import CountUp from "react-countup";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const stats = [
  {
    value: 70,
    suffix: "%",
    label: "Faster workflow execution",
    sub: "Compared to fully manual process handling",
    color: "#7F30D9",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    value: 3,
    suffix: "×",
    label: "Support resolution speed",
    sub: "Faster than human-only support teams",
    color: "#366BFF",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    value: 50,
    suffix: "%",
    label: "Manual work eliminated",
    sub: "Across operations, HR, and support teams",
    color: "#6A4DE9",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    value: 24,
    suffix: "/7",
    label: "Uninterrupted AI execution",
    sub: "Agents run around the clock, always on",
    color: "#10B981",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

function StatCard({ stat, i }: { stat: typeof stats[0]; i: number }) {
  const ref  = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: i * 0.1, ease }}
      whileHover={{ y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
      className="group relative flex flex-col gap-5 rounded-[2rem] bg-white p-7"
      style={{
        boxShadow:
          "0 10px 28px -28px rgba(23,26,31,0.28), inset 0 0 0 1px rgba(127,48,217,0.08)",
      }}
    >
      {/* Hover glow */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          boxShadow:
            "inset 0 0 0 1.5px rgba(127,48,217,0.22), 0 24px 60px -32px rgba(127,48,217,0.20)",
        }}
      />

      {/* Icon */}
      <div
        className="h-11 w-11 rounded-2xl flex items-center justify-center shrink-0"
        style={{
          background: `linear-gradient(135deg, ${stat.color}18, ${stat.color}30)`,
          color: stat.color,
        }}
      >
        {stat.icon}
      </div>

      {/* Number */}
      <div className="flex items-baseline gap-0.5 leading-none">
        {inView && (
          <CountUp start={0} end={stat.value} duration={2.2} delay={0.1}>
            {({ countUpRef }) => (
              <span
                ref={countUpRef}
                className="text-[clamp(3rem,5vw,4.5rem)] font-black tracking-[-0.055em] gradient-text"
              />
            )}
          </CountUp>
        )}
        <span
          className="text-[clamp(1.8rem,3.2vw,3rem)] font-black tracking-tight gradient-text"
        >
          {stat.suffix}
        </span>
      </div>

      {/* Labels */}
      <div>
        <p className="text-[15.5px] font-bold text-[#0a0a0a] leading-snug">
          {stat.label}
        </p>
        <p className="text-[13px] text-[#55525B]/65 mt-1 leading-snug">{stat.sub}</p>
      </div>

      {/* Bottom accent */}
      <div
        className="absolute bottom-0 left-7 right-7 h-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(to right, ${stat.color}, ${stat.color}44)` }}
      />
    </motion.div>
  );
}

export default function Metrics() {
  const ref   = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="w-full py-[120px] px-4 sm:px-6 lg:px-10 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #fafbff 0%, #f4f0ff 55%, #edf5ff 100%)",
      }}
    >
      {/* Background depth glows */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[1000px]"
          style={{
            background:
              "radial-gradient(ellipse at top, rgba(127,48,217,0.09) 0%, transparent 62%)",
          }}
        />
        <div
          className="absolute bottom-0 right-0 h-[400px] w-[600px]"
          style={{
            background:
              "radial-gradient(ellipse at bottom-right, rgba(54,107,255,0.07) 0%, transparent 62%)",
          }}
        />
        {/* Subtle dot grid texture */}
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(127,48,217,0.18) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            maskImage:
              "radial-gradient(ellipse 80% 60% at 50% 50%, black 30%, transparent 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1280px]">

        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label mb-5"
          >
            Proven Impact
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.62, delay: 0.08, ease }}
            className="text-[clamp(2rem,4vw,48px)] font-bold tracking-[-0.03em] leading-[1.07] text-[#0a0a0a]"
          >
            Real results from{" "}
            <span className="gradient-text">real deployments</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.16, ease }}
            className="mt-4 text-[17px] text-[#55525B] leading-relaxed"
          >
            Measured outcomes across 500+ teams who replaced manual work with
            Odin&apos;s AI workforce.
          </motion.p>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} i={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.5 }}
          className="mt-14 flex flex-col items-center gap-3"
        >
          <a href="#" className="btn-primary group min-w-[240px]">
            See Customer Success Stories
            <svg
              className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </a>
          <p className="text-[12px] text-[#55525B]/50">
            Across sales, HR, support, and operations teams
          </p>
        </motion.div>

      </div>
    </section>
  );
}
