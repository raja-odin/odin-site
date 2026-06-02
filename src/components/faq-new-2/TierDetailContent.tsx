"use client";

import type { FaqAnswerBlock } from "@/data/faq-new-2";
import HighlightText from "@/components/faq-new-2/HighlightText";

const tierHighlightTerms: Record<string, string[]> = {
  "tier-1": [
    "Digital Clerk",
    "Pass/Fail",
    "Yes/No",
    "Approve/Reject",
    "1–3 days",
    "8–10 hrs",
    "Automated Customer ID Verification",
    "zero human review",
    "instant OCR extraction",
  ],
  "tier-2": [
    "Digital Supervisor",
    "3–7 days",
    "2 hrs",
    "3–5 days",
    "under 2 hours",
    "End-to-End Employee Onboarding",
    "autonomously",
    "HRMS",
    "ERP",
    "bidirectional API",
  ],
  "tier-3": [
    "Digital Subject Matter Expert",
    "directly grow revenue",
    "5×",
    "5–14 days",
    "Global Channel Ordering Agent",
    "natural language",
    "real-time data",
    "NLP",
    "supply chain ERP",
  ],
};

function StatHighlight({
  number,
  label,
}: {
  number: string;
  label: string;
}) {
  return (
    <div
      className="flex flex-col gap-2 rounded-2xl px-5 py-4 sm:flex-row sm:items-center sm:gap-6"
      style={{ background: "rgba(127,48,217,0.06)", boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.12)" }}
    >
      <span className="shrink-0 text-[clamp(1.35rem,2.5vw,1.75rem)] font-semibold text-[#7F30D9]">
        {number}
      </span>
      <p className="text-[14px] font-medium leading-relaxed text-[#171A1F]">{label}</p>
    </div>
  );
}

function ExampleBlock({ text, terms }: { text: string; terms: string[] }) {
  const match = text.match(/^(Real-world example — [^:]+:)([\s\S]*)$/);
  if (!match) {
    return (
      <p className="leading-relaxed">
        <HighlightText text={text} terms={terms} />
      </p>
    );
  }

  return (
    <div
      className="rounded-2xl px-5 py-4"
      style={{
        background: "linear-gradient(135deg, #ffffff 0%, #f7f3ff 100%)",
        boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.08)",
      }}
    >
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#7F30D9]">
        {match[1].replace(/:$/, "")}
      </p>
      <p className="leading-relaxed">
        <HighlightText text={match[2].trim()} terms={terms} />
      </p>
    </div>
  );
}

function TierDetailContent({
  blocks,
  questionId,
}: {
  blocks: FaqAnswerBlock[];
  questionId: string;
}) {
  const terms = tierHighlightTerms[questionId] ?? [];

  return (
    <div className="space-y-5">
      {blocks.map((block, i) => {
        if (block.type === "paragraph") {
          if (block.text === "Characteristics:") {
            return (
              <p key={i} className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7F30D9]">
                {block.text}
              </p>
            );
          }
          if (block.text.startsWith("Real-world example —")) {
            return <ExampleBlock key={i} text={block.text} terms={terms} />;
          }
          return (
            <p key={i} className="text-[15px] leading-relaxed text-[#55525B]">
              <HighlightText text={block.text} terms={terms} />
            </p>
          );
        }
        if (block.type === "bullets") {
          return (
            <ul key={i} className="grid gap-2 sm:grid-cols-2">
              {block.items.map((item) => (
                <li
                  key={item}
                  className="rounded-xl bg-white px-4 py-3 text-[14px] leading-relaxed text-[#55525B]"
                  style={{ boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.08)" }}
                >
                  <HighlightText text={item} terms={terms} />
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === "stat") {
          return (
            <StatHighlight
              key={i}
              number={block.callout.number}
              label={block.callout.label}
            />
          );
        }
        return null;
      })}
    </div>
  );
}

export default function TierDetailContentWrapper({
  blocks,
  questionId,
  title,
}: {
  blocks: FaqAnswerBlock[];
  questionId: string;
  title: string;
}) {
  return (
    <>
      <h4 className="mb-6 text-[16px] font-semibold leading-snug text-[#171A1F] sm:text-[17px]">
        {title}
      </h4>
      <TierDetailContent blocks={blocks} questionId={questionId} />
    </>
  );
}

export { TierDetailContent };
