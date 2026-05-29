"use client";

import { motion } from "framer-motion";
import type { GoldenMetric } from "@/data/competitive-benchmarking";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const metricIcons = [
  // Deployment velocity
  (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      d="M13 10V3L4 14h7v7l9-11h-7z"
    />
  ),
  // Memory
  (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      d="M4 7v10c0 2 1 3 3 3h10c2 0 3-1 3-3V7M4 7c0-2 1-3 3-3h4c2 0 3 1 3 3M4 7h16M9 11h6"
    />
  ),
  // HITL
  (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
    />
  ),
  // Actions
  (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
    />
  ),
  // Reasoning
  (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
    />
  ),
];

function HighlightedText({ text, terms }: { text: string; terms: string[] }) {
  if (terms.length === 0) return <>{text}</>;

  const pattern = new RegExp(
    `(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
    "gi",
  );
  const parts = text.split(pattern);

  return (
    <>
      {parts.map((part, i) =>
        terms.some((t) => t.toLowerCase() === part.toLowerCase()) ? (
          <span key={i} className="font-semibold text-[#7F30D9]">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

type GoldenMetricCardProps = {
  metric: GoldenMetric;
  index: number;
};

export default function GoldenMetricCard({ metric, index }: GoldenMetricCardProps) {
  const icon = metricIcons[index];

  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.07, ease }}
      whileHover={{ y: -4, transition: { duration: 0.22 } }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[28px] bg-white p-6 lg:p-8"
      style={{
        boxShadow:
          "0 12px 36px -28px rgba(23,26,31,0.28), inset 0 0 0 1px rgba(127,48,217,0.08)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "linear-gradient(90deg, #366BFF, #7F30D9)" }}
        aria-hidden
      />

      {/* Header: badge + title + outcome chip */}
      <div className="mb-6 flex items-start gap-4">
        <span
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-[14px] font-bold tabular-nums tracking-tight text-[#7F30D9]"
          style={{
            background: "rgba(127,48,217,0.08)",
            boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.12)",
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="min-w-0 flex-1 pt-0.5">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#7F30D9]"
              style={{
                background: "rgba(127,48,217,0.07)",
                boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.12)",
              }}
            >
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden
              >
                {icon}
              </svg>
              {metric.outcomeChip}
            </span>
          </div>
          <h3 className="text-[clamp(1.1rem,1.8vw,1.35rem)] font-semibold leading-snug tracking-[-0.02em] text-[#171A1F]">
            {metric.title}
          </h3>
        </div>
      </div>

      {/* Benchmark question — secondary, compact */}
      <div
        className="mb-5 rounded-xl px-4 py-3"
        style={{
          background: "linear-gradient(135deg, #fbf8ff 0%, #f3f8ff 100%)",
          boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.08)",
        }}
      >
        <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#8B8894]">
          Benchmark
        </p>
        <p className="text-[13.5px] font-medium leading-snug text-[#55525B]">
          {metric.benchmark}
        </p>
      </div>

      <div
        className="mb-5 h-px w-full bg-gradient-to-r from-transparent via-[rgba(127,48,217,0.15)] to-transparent"
        aria-hidden
      />

      {/* Odin Advantage — primary focus */}
      <div className="flex flex-1 flex-col">
        <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#7F30D9]">
          Odin Advantage
        </p>

        <p className="mb-4 text-[15px] font-semibold leading-snug text-[#171A1F] lg:text-[16px]">
          {metric.keyTakeaway}
        </p>

        <ul className="space-y-3">
          {metric.supportingPoints.map((point) => (
            <li key={point.slice(0, 40)} className="flex gap-2.5">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-[#366BFF] to-[#7F30D9]"
                aria-hidden
              />
              <p className="text-[13.5px] leading-relaxed text-[#55525B]">
                <HighlightedText text={point} terms={metric.accentTerms} />
              </p>
            </li>
          ))}
        </ul>
      </div>
    </motion.li>
  );
}
