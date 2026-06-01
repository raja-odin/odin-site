"use client";

import { ArrowDown } from "lucide-react";
import { faqNew2Content } from "@/data/faq-new-2";
import HighlightText from "@/components/faq-new-2/HighlightText";
import { scrollToAnchor } from "@/components/faq-new-2/utils";

export default function SectionTransitionBridge() {
  const { label, paragraphs, highlights, stats } = faqNew2Content.sectionTransition;
  const [lead, ...supporting] = paragraphs;

  return (
    <section
      id="faq-section-transition"
      className="scroll-mt-28 border-y border-[rgba(127,48,217,0.08)] px-4 py-16 sm:px-6 sm:py-20 lg:px-10"
      style={{
        background: "linear-gradient(180deg, #faf8ff 0%, #ffffff 55%, #fafbff 100%)",
      }}
    >
      <div className="mx-auto max-w-[1280px] text-center">
        <p className="section-label mb-6">{label}</p>

        <div
          className="rounded-[28px] bg-white px-6 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14"
          style={{
            boxShadow:
              "0 18px 50px -36px rgba(127,48,217,0.22), inset 0 0 0 1px rgba(127,48,217,0.1)",
          }}
        >
          <p className="mx-auto max-w-4xl text-[clamp(1.125rem,2.2vw,1.5rem)] font-semibold leading-[1.45] tracking-[-0.02em] text-[#171A1F]">
            <HighlightText text={lead} terms={highlights} />
          </p>

          <div className="mx-auto my-8 h-px w-20 bg-gradient-to-r from-transparent via-[#7F30D9]/35 to-transparent" />

          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map((stat) => (
              <div
                key={stat.number}
                className="flex flex-col gap-2 rounded-2xl px-5 py-4 text-left sm:flex-row sm:items-center sm:gap-5 sm:text-left"
                style={{
                  background: "rgba(127,48,217,0.06)",
                  boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.12)",
                }}
              >
                <span className="shrink-0 text-[clamp(1.35rem,2.5vw,1.75rem)] font-semibold text-[#7F30D9]">
                  {stat.number}
                </span>
                <p className="text-[14px] font-medium leading-relaxed text-[#171A1F]">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:gap-10 lg:text-left">
            {supporting.map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="type-section-copy">
                <HighlightText text={paragraph} terms={highlights} />
              </p>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => scrollToAnchor("faq-tier-framework")}
          className="group mx-auto mt-10 flex flex-col items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7F30D9]/40 focus-visible:ring-offset-2"
          aria-label="Continue to the Three-Tier Automation Framework"
        >
          <span className="text-[13px] font-semibold text-[#7F30D9] transition-colors group-hover:text-[#6a28b8]">
            Explore the framework below
          </span>
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f7f3ff] text-[#7F30D9] ring-1 ring-[#7F30D9]/15 transition-transform group-hover:translate-y-0.5"
            aria-hidden
          >
            <ArrowDown className="h-4 w-4" strokeWidth={2.5} />
          </span>
        </button>
      </div>
    </section>
  );
}
