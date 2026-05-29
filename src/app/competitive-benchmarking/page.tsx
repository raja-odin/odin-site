"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MarketingHeroBackground from "@/components/MarketingHeroBackground";
import SectionCurve from "@/components/SectionCurve";
import ComparisonMatrix from "@/components/competitive-benchmarking/ComparisonMatrix";
import GoldenMetricCard from "@/components/competitive-benchmarking/GoldenMetricCard";
import { goldenMetrics, highlightBullets } from "@/data/competitive-benchmarking";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

const highlightIcons = [
  (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      d="M13 10V3L4 14h7v7l9-11h-7z"
    />
  ),
  (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
    />
  ),
  (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
    />
  ),
  (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  ),
];

function SectionIntro({
  label,
  title,
  description,
  titleId,
  className = "",
}: {
  label: string;
  title: string;
  description: string;
  titleId?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className={`mx-auto max-w-2xl text-center ${className}`}>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, ease }}
        className="section-label mb-5"
      >
        {label}
      </motion.p>
      <motion.h2
        id={titleId}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.62, delay: 0.08, ease }}
        className="type-section-title text-[#171A1F]"
      >
        {title}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.16, ease }}
        className="mt-4 type-section-copy"
      >
        {description}
      </motion.p>
    </div>
  );
}

export default function CompetitiveBenchmarkingPage() {
  const ctaRef = useRef<HTMLDivElement>(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: "-80px" });

  return (
    <main className="min-h-screen bg-[#fafbff]">
      <Navbar />

      {/* Hero */}
      <section
        className="relative isolate grid min-h-[calc(100svh-4rem)] place-items-center overflow-hidden pt-16"
        style={{ background: "linear-gradient(135deg, #ffffff 0%, #f7f3ff 45%, #edf6ff 100%)" }}
      >
        <MarketingHeroBackground />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 xl:px-12">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <motion.div {...fade(0)}>
              <div className="badge-pill mb-6">
                <svg className="h-3.5 w-3.5 text-[#7F30D9]" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path d="M12 2l1.09 3.26L16.5 4.5l-2.27 2.77L15 11l-3-1.85L9 11l.77-3.73L7.5 4.5l3.41.74L12 2z" />
                </svg>
                <span>Competitive Benchmarking</span>
              </div>
            </motion.div>

            <motion.h1 {...fade(0.08)} className="type-hero text-[#171A1F]">
              The Matrix Teams Use to Pick an{" "}
              <span className="gradient-text">Agentic Platform</span>
            </motion.h1>

            <motion.p {...fade(0.16)} className="mx-auto mt-6 max-w-2xl type-section-copy">
              How to judge autonomy, memory, and reasoning depth before you sign an enterprise
              contract.
            </motion.p>

            <motion.div
              {...fade(0.28)}
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <a href="#" className="btn-primary group min-w-[220px]">
                <span>Talk to Sales</span>
                <svg
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
                <span className="gradient-bar" />
              </a>
              <a href="#compare" className="btn-secondary min-w-[200px]">
                <svg className="h-4 w-4 text-[#7F30D9]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7"
                  />
                </svg>
                View the matrix
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      <SectionCurve from="#edf6ff" to="#ffffff" variant="sweep-right" />

      {/* Matrix */}
      <section
        id="compare"
        aria-labelledby="compare-section-heading"
        className="relative scroll-mt-24 overflow-hidden px-4 py-[100px] sm:px-6 lg:px-10 lg:py-[120px]"
        style={{
          background:
            "linear-gradient(180deg, #fafbff 0%, #ffffff 38%, #f7f3ff 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(127,48,217,0.2)] to-transparent"
          aria-hidden
        />
        <div className="mx-auto w-full max-w-[1440px] xl:max-w-[1536px]">
          <div className="mb-14 lg:mb-16">
            <SectionIntro
              label="Head-to-Head"
              titleId="compare-section-heading"
              title="Competitive Benchmarking Matrix"
              description="See how Odin AI stacks up against legacy automation tools, workflow platforms, and AI assistants across the metrics that matter."
            />
          </div>

          <ComparisonMatrix />
        </div>
      </section>

      <SectionCurve from="#ffffff" to="#f7f3ff" variant="sweep-left" />

      {/* Highlights */}
      <section className="relative px-4 py-[80px] sm:px-6 lg:px-10" style={{ background: "#f7f3ff" }}>
        <div
          className="pointer-events-none absolute left-1/2 top-8 h-[280px] w-[640px] -translate-x-1/2 rounded-full opacity-60 blur-[90px]"
          style={{ background: "radial-gradient(circle, rgba(127,48,217,0.12) 0%, transparent 70%)" }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-[1280px]">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {highlightBullets.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.07, ease }}
                whileHover={{ y: -4, transition: { duration: 0.22 } }}
                className="group flex flex-col gap-4 rounded-[26px] bg-white p-6"
                style={{
                  boxShadow: "0 10px 28px -28px rgba(23,26,31,0.28), inset 0 0 0 1px rgba(127,48,217,0.08)",
                }}
              >
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-[#7F30D9] transition-colors duration-200 group-hover:bg-[#7F30D9] group-hover:text-white"
                  style={{ background: "rgba(127,48,217,0.08)" }}
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                    {highlightIcons[i]}
                  </svg>
                </div>
                <p className="text-[15px] font-semibold leading-snug text-[#171A1F]">{item}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <SectionCurve from="#f7f3ff" to="#fafbff" variant="ribbon" />

      {/* Golden metrics */}
      <section
        id="metrics"
        aria-labelledby="metrics-section-heading"
        className="relative scroll-mt-24 overflow-hidden px-4 pb-[100px] sm:px-6 lg:px-10 lg:pb-[120px]"
        style={{ background: "#fafbff" }}
      >
        <div
          className="pointer-events-none absolute left-1/2 top-24 h-[420px] w-[min(900px,90%)] -translate-x-1/2 rounded-full opacity-70 blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse, rgba(127,48,217,0.1) 0%, rgba(54,107,255,0.06) 45%, transparent 72%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-[1280px]">
          <div className="mb-14 lg:mb-16">
            <SectionIntro
              label="Evaluation Framework"
              titleId="metrics-section-heading"
              title='The "Golden Metrics" for Agentic AI'
              description="How to judge autonomy, memory, and reasoning depth before you sign an enterprise contract."
              className="max-w-4xl"
            />
          </div>

          <ul className="grid gap-6 lg:grid-cols-2 lg:gap-8">
            {goldenMetrics.map((metric, i) => (
              <GoldenMetricCard key={metric.title} metric={metric} index={i} />
            ))}
          </ul>
        </div>
      </section>

      <SectionCurve from="#fafbff" to="#ffffff" variant="sweep-right" />

      {/* CTA */}
      <section
        ref={ctaRef}
        className="relative overflow-hidden px-4 py-[120px] sm:px-6 lg:px-10"
        style={{
          background: "linear-gradient(160deg, #ffffff 0%, #f5f0ff 45%, #eef5ff 100%)",
        }}
      >
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute top-1/2 left-1/2 h-[700px] w-[1000px] -translate-x-1/2 -translate-y-1/2"
            style={{
              background: "radial-gradient(ellipse, rgba(127,48,217,0.12) 0%, transparent 65%)",
            }}
          />
          <div
            className="absolute -top-20 right-0 h-[500px] w-[500px]"
            style={{
              background: "radial-gradient(ellipse at top-right, rgba(54,107,255,0.09) 0%, transparent 62%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.30]"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(127,48,217,0.20) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
              maskImage: "radial-gradient(ellipse 75% 65% at 50% 50%, black 20%, transparent 100%)",
            }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={ctaInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease }}
          className="relative mx-auto flex max-w-[720px] flex-col items-center text-center"
        >
          <div
            className="mb-8 inline-flex items-center gap-2 rounded-full px-4 py-2"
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
            <span className="section-label">Ready to evaluate?</span>
          </div>

          <h2 className="type-section-title text-[#171A1F]">
            See Odin outperform your current stack in a{" "}
            <span className="gradient-text">live demo</span>
          </h2>

          <p className="mt-5 type-section-copy">
            Book a 30-minute session with our team and see how Odin handles your actual workflows —
            not a canned demo.
          </p>

          <a href="#" className="btn-primary group mt-10 min-w-[220px]">
            Book a Live Demo
            <svg
              className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            <span className="gradient-bar" />
          </a>

          <div className="mt-10 flex flex-wrap justify-center gap-2.5">
            {highlightBullets.map((item) => (
              <span
                key={item}
                className="inline-flex max-w-[280px] items-center gap-2 rounded-full px-4 py-2 text-left text-[12.5px] font-semibold leading-snug text-[#55525B] sm:max-w-none sm:text-center sm:text-[13px]"
                style={{
                  background: "rgba(255,255,255,0.75)",
                  boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.10), 0 4px 12px -6px rgba(127,48,217,0.10)",
                  backdropFilter: "blur(6px)",
                }}
              >
                <svg
                  className="h-3.5 w-3.5 shrink-0 text-[#7F30D9]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      <SectionCurve from="#eef5ff" to="#ffffff" variant="ribbon" />

      <Footer />
    </main>
  );
}
