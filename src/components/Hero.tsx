"use client";

import { motion } from "framer-motion";
import HeroParticles from "./HeroParticles";

/* ─── Hero ───────────────────────────────────────────────────────────────── */
const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const fade = (delay = 0) => ({
  initial:    { opacity: 0, y: 24 },
  animate:    { opacity: 1, y: 0  },
  transition: { duration: 0.7, delay, ease },
});

export default function Hero() {
  return (
    <section
      className="relative isolate min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16"
      style={{ background: "linear-gradient(135deg, #ffffff 0%, #f7f3ff 45%, #edf6ff 100%)" }}
    >
      {/* Subtle depth blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 h-[600px] w-[900px] rounded-full opacity-40"
          style={{ background: "radial-gradient(ellipse, rgba(127,48,217,0.08) 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-0 right-0 h-[400px] w-[500px] rounded-full opacity-30"
          style={{ background: "radial-gradient(ellipse, rgba(54,107,255,0.07) 0%, transparent 70%)" }}
        />
        <div className="hero-vignette absolute inset-0" />
        <div className="hero-grid absolute inset-0 opacity-[0.22]" />
      </div>

      {/* Premium particle background */}
      <HeroParticles intensity="balanced" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="mx-auto max-w-4xl text-center flex flex-col items-center">

            {/* Badge */}
            <motion.div {...fade(0)}>
              <div className="badge-pill mb-6">
                <svg className="h-3.5 w-3.5 text-[#7F30D9]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l1.09 3.26L16.5 4.5l-2.27 2.77L15 11l-3-1.85L9 11l.77-3.73L7.5 4.5l3.41.74L12 2z" />
                </svg>
                <span>AI Workforce Platform</span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              {...fade(0.08)}
              className="text-[clamp(2.6rem,5.5vw,72px)] font-bold leading-[1.06] tracking-[-0.035em] text-[#0a0a0a]"
            >
              Your AI Workforce.{" "}
              <span className="gradient-text">Running Your Business.</span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              {...fade(0.16)}
              className="mx-auto mt-6 max-w-2xl text-[clamp(1rem,2vw,19px)] font-semibold leading-relaxed tracking-[-0.01em] text-[#262626]"
            >
              Deploy AI agents that do more than respond. They execute workflows,
              automate operations, and create measurable business outcomes across every system.
            </motion.p>

            {/* Support line */}
            <motion.p
              {...fade(0.22)}
              className="mt-3 max-w-xl text-[15px] text-[#55525B] leading-relaxed"
            >
              From support to sales to operations — ODIN turns natural language into execution.
            </motion.p>

            {/* CTAs */}
            <motion.div
              {...fade(0.3)}
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <a href="#" className="btn-primary group min-w-[220px]">
                <span>Deploy Your First AI Agent</span>
                <svg className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
                <span className="gradient-bar" />
              </a>
              <a href="#" className="btn-secondary min-w-[180px]">
                <svg className="h-4 w-4 text-[#7F30D9]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                See It In Action
              </a>
            </motion.div>

            {/* Trust bar */}
            <motion.div {...fade(0.42)} className="mt-20 flex flex-col items-center gap-5">
              <p className="section-label opacity-50">Trusted by forward-thinking teams</p>
              <div
                className="mx-auto rounded-3xl px-7 py-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-3"
                style={{
                  background: "rgba(255,255,255,0.75)",
                  boxShadow: "0 24px 70px -42px rgba(127,48,217,0.12)",
                  backdropFilter: "blur(8px)",
                }}
              >
                {["Meridian", "Nexus AI", "Orbital", "Stratus", "Pulse Co", "Vanta"].map((name) => (
                  <span key={name} className="text-[13px] font-semibold text-[#55525B]/60 tracking-wide">
                    {name}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="section-label opacity-30 text-[10px]">Scroll</span>
        <div className="w-px h-7 bg-gradient-to-b from-[rgba(127,48,217,0.25)] to-transparent" />
      </motion.div>
    </section>
  );
}
