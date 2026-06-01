"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { faqNew2Content } from "@/data/faq-new-2";
import TierDetailContentWrapper from "@/components/faq-new-2/TierDetailContent";
import SelectionMatrixSection from "@/components/faq-new-2/SelectionMatrixSection";
import { usePrefersReducedMotion } from "@/components/faq-new-2/utils";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

export default function TierFrameworkSection() {
  const content = faqNew2Content.tierFramework;
  const reduced = usePrefersReducedMotion();
  const [expandedTier, setExpandedTier] = useState<number | null>(1);

  const badgeClass = (style: string) => {
    if (style === "success") return "bg-emerald-50 text-emerald-700 ring-emerald-200";
    if (style === "accent") return "bg-[#edf6ff] text-[#366BFF] ring-[#366BFF]/20";
    return "bg-[#f7f3ff] text-[#7F30D9] ring-[#7F30D9]/20";
  };

  const toggleTier = (tier: number) => {
    setExpandedTier((prev) => (prev === tier ? null : tier));
  };

  return (
    <section id="faq-tier-framework" className="scroll-mt-28">
      <div className="mb-12 text-center">
        <p className="section-label mb-4">{content.sectionLabel}</p>
        <h2 className="type-section-title text-[#171A1F]">{content.title}</h2>
        <p className="mx-auto mt-4 max-w-3xl type-section-copy">{content.description}</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
        {content.tiers.map((tier) => {
          const isSelected = expandedTier === tier.tier;
          return (
            <button
              key={tier.tier}
              type="button"
              onClick={() => toggleTier(tier.tier)}
              aria-expanded={isSelected}
              className={`flex flex-col rounded-[28px] p-6 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7F30D9]/40 sm:p-7 ${
                isSelected ? "ring-2 ring-[#7F30D9]/30" : "hover:-translate-y-0.5"
              }`}
              style={{
                background: isSelected
                  ? "linear-gradient(160deg, #f8f4ff 0%, #ffffff 100%)"
                  : "#ffffff",
                boxShadow: isSelected
                  ? "0 24px 60px -24px rgba(127,48,217,0.28), inset 0 0 0 1px rgba(127,48,217,0.14)"
                  : tier.tier === 1
                    ? "0 18px 50px -36px rgba(16,185,129,0.12), inset 0 0 0 1px rgba(127,48,217,0.08)"
                    : tier.tier === 2
                      ? "0 18px 50px -36px rgba(54,107,255,0.12), inset 0 0 0 1px rgba(127,48,217,0.08)"
                      : "0 18px 50px -36px rgba(127,48,217,0.15), inset 0 0 0 1px rgba(127,48,217,0.08)",
              }}
            >
              <span
                className={`inline-flex w-fit rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] ring-1 ${badgeClass(tier.badgeStyle)}`}
              >
                {tier.badge}
              </span>
              <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-[#8B8894]">
                Tier {tier.tier}
              </p>
              <h3 className="mt-1 type-card-title">{tier.title}</h3>
              <p className="text-[14px] font-medium text-[#7F30D9]">{tier.subtitle}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#faf8ff] px-2.5 py-1 text-[11px] font-semibold text-[#55525B]">
                  {tier.deployTime}
                </span>
                <span className="rounded-full bg-[#faf8ff] px-2.5 py-1 text-[11px] font-semibold text-[#55525B]">
                  {tier.complexity}
                </span>
              </div>
              <p className="mt-4 flex-1 text-[14px] leading-relaxed text-[#55525B]">{tier.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {tier.properties.map((p) => (
                  <li
                    key={p}
                    className="rounded-full px-2.5 py-1 text-[11px] font-medium text-[#7F30D9]"
                    style={{ background: "rgba(127,48,217,0.08)" }}
                  >
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[12px] text-[#8B8894]">
                <span className="font-semibold text-[#55525B]">Examples: </span>
                {tier.examples}
              </p>
              <p className="mt-3 text-[13px] font-semibold text-[#171A1F]">{tier.primaryValue}</p>
              <span className="mt-5 text-[13px] font-semibold text-[#7F30D9]">
                {isSelected ? "Hide full details" : "See full details →"}
              </span>
            </button>
          );
        })}
      </div>

      {expandedTier !== null && (
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.35, ease }}
          className="mt-8 rounded-[24px] bg-[#faf8ff] p-6 sm:p-8"
          style={{ boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.1)" }}
        >
          {(() => {
            const tier = content.tiers.find((t) => t.tier === expandedTier);
            if (!tier) return null;
            return (
              <TierDetailContentWrapper
                title={tier.detailTitle}
                questionId={tier.highlightId}
                blocks={tier.detailBlocks}
              />
            );
          })()}
        </motion.div>
      )}

      <SelectionMatrixSection />
    </section>
  );
}
