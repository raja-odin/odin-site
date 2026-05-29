"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import type { ProcessType } from "@/data/faq";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const processIcons = [
  (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
    />
  ),
];

function HighlightedText({ text, terms }: { text: string; terms: string[] }) {
  const stripped = text.replace(/\*\*/g, "");
  if (terms.length === 0) return <>{stripped}</>;

  const pattern = new RegExp(
    `(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
    "gi",
  );
  const parts = stripped.split(pattern);

  return (
    <>
      {parts.map((part, i) =>
        terms.some((t) => t.toLowerCase() === part.toLowerCase()) ? (
          <strong key={i} className="font-semibold text-[#171A1F]">
            {part}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

function SectionBox({
  label,
  labelClass,
  background,
  children,
  className = "",
}: {
  label: string;
  labelClass: string;
  background: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl px-5 py-4 sm:px-6 sm:py-5 ${className}`}
      style={{
        background,
        boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.06)",
      }}
    >
      <p className={`mb-2.5 text-[10px] font-bold uppercase tracking-[0.14em] ${labelClass}`}>
        {label}
      </p>
      <div className="text-[14px] leading-relaxed text-[#55525B] sm:text-[15px]">{children}</div>
    </div>
  );
}

type ProcessTypeCardProps = {
  process: ProcessType;
  index: number;
};

export default function ProcessTypeCard({ process, index }: ProcessTypeCardProps) {
  const icon = processIcons[index];

  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.07, ease }}
      className="overflow-hidden rounded-[28px] bg-white p-6 sm:p-8 lg:p-9"
      style={{
        boxShadow:
          "0 18px 50px -36px rgba(23,26,31,0.22), inset 0 0 0 1px rgba(127,48,217,0.08)",
      }}
    >
      <div className="mb-6 flex items-center gap-4">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
          style={{
            background: "linear-gradient(135deg, #366BFF 0%, #7F30D9 100%)",
            boxShadow: "0 4px 14px -4px rgba(127,48,217,0.45)",
          }}
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
            {icon}
          </svg>
        </span>
        <h3 className="type-card-title text-[#171A1F]">
          {process.number}. {process.title}
        </h3>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <SectionBox
          label="Definition"
          labelClass="text-[#7F30D9]"
          background="linear-gradient(135deg, #fbf8ff 0%, #f7f3ff 100%)"
        >
          <p>{process.definition}</p>
        </SectionBox>

        <SectionBox
          label="The Analogy"
          labelClass="text-[#366BFF]"
          background="linear-gradient(135deg, #f0f8ff 0%, #eef6ff 100%)"
        >
          <p>
            <HighlightedText text={process.analogy} terms={process.accentTerms} />
          </p>
        </SectionBox>

        <SectionBox
          label="Logic Type / Complexity"
          labelClass="text-[#8B8894]"
          background="#f8fafc"
          className="sm:col-span-2"
        >
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="text-[12px] font-medium text-[#8B8894]">Complexity</span>
            <span
              className="inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#7F30D9]"
              style={{
                background: "rgba(127,48,217,0.08)",
                boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.14)",
              }}
            >
              {process.complexityShort}
            </span>
          </div>
          <p>
            <HighlightedText text={process.logicType} terms={process.accentTerms} />
          </p>
        </SectionBox>

        <SectionBox
          label={process.exampleLabel}
          labelClass="text-[#7F30D9]"
          background="linear-gradient(135deg, #fbf8ff 0%, #f7f3ff 100%)"
          className="sm:col-span-2"
        >
          <p>
            <HighlightedText text={process.example} terms={process.accentTerms} />
          </p>
        </SectionBox>

        <SectionBox
          label={process.valueLabel}
          labelClass="text-[#366BFF]"
          background="linear-gradient(135deg, #f0f8ff 0%, #eef6ff 100%)"
          className="sm:col-span-2"
        >
          <p>
            <HighlightedText text={process.valueJustification} terms={process.accentTerms} />
          </p>
        </SectionBox>
      </div>
    </motion.li>
  );
}
