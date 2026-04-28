"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const trust = [
  "500+ Teams Deployed",
  "10M+ Tasks Automated",
  "Deploy in < 7 Days",
  "No Engineering Required",
];

export default function FinalCTA() {
  const ref   = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="w-full relative overflow-hidden py-[120px] px-4 sm:px-6 lg:px-10"
      style={{
        background:
          "linear-gradient(160deg, #ffffff 0%, #f5f0ff 45%, #eef5ff 100%)",
      }}
    >
      {/* Background depth layers */}
      <div className="pointer-events-none absolute inset-0">
        {/* Central spotlight */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[700px] w-[1000px]"
          style={{
            background:
              "radial-gradient(ellipse, rgba(127,48,217,0.12) 0%, transparent 65%)",
          }}
        />
        {/* Top-right accent */}
        <div
          className="absolute -top-20 right-0 h-[500px] w-[500px]"
          style={{
            background:
              "radial-gradient(ellipse at top-right, rgba(54,107,255,0.09) 0%, transparent 62%)",
          }}
        />
        {/* Bottom-left accent */}
        <div
          className="absolute -bottom-20 left-0 h-[400px] w-[500px]"
          style={{
            background:
              "radial-gradient(ellipse at bottom-left, rgba(106,77,233,0.08) 0%, transparent 62%)",
          }}
        />
        {/* Dot grid texture */}
        <div
          className="absolute inset-0 opacity-[0.30]"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(127,48,217,0.20) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage:
              "radial-gradient(ellipse 75% 65% at 50% 50%, black 20%, transparent 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1280px] flex flex-col items-center text-center">

        {/* Live badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease }}
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-8"
          style={{
            background: "rgba(127,48,217,0.07)",
            boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.16)",
          }}
        >
          <motion.span
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="h-2 w-2 rounded-full bg-emerald-500"
          />
          <span className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#7F30D9]">
            Deploy in under 7 days
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.68, delay: 0.08, ease }}
          className="text-[clamp(2.4rem,5.5vw,64px)] font-black tracking-[-0.04em] leading-[1.04] text-[#0a0a0a] max-w-4xl"
        >
          Build your AI workforce{" "}
          <span className="gradient-text">today</span>
        </motion.h2>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.16, ease }}
          className="mt-5 max-w-xl text-[18px] text-[#55525B] leading-relaxed"
        >
          Join 500+ teams that have replaced manual work with intelligent
          execution. No engineering required.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.24, ease }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <a href="#" className="btn-primary group min-w-[220px] h-[54px]">
            Get Started Free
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
          <a href="#" className="btn-secondary min-w-[200px] h-[54px]">
            <svg
              className="h-4 w-4 text-[#7F30D9]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            Book a Demo
          </a>
        </motion.div>

        {/* Trust chips */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.34, ease }}
          className="mt-10 flex flex-wrap justify-center gap-2.5"
        >
          {trust.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold text-[#55525B]"
              style={{
                background: "rgba(255,255,255,0.75)",
                boxShadow:
                  "inset 0 0 0 1px rgba(127,48,217,0.10), 0 4px 12px -6px rgba(127,48,217,0.10)",
                backdropFilter: "blur(6px)",
              }}
            >
              <svg
                className="h-3.5 w-3.5 text-[#7F30D9] shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              {item}
            </span>
          ))}
        </motion.div>

        {/* Fine print */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.44 }}
          className="mt-6 text-[12.5px] text-[#55525B]/40"
        >
          No credit card required · Cancel anytime · SOC 2 compliant
        </motion.p>

      </div>
    </section>
  );
}
