"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { faqNew2Content, type FaqAnswerBlock, type FaqQuestion } from "@/data/faq-new-2";
import { ChatgptComparisonTable, TcoComparisonTable } from "@/components/faq-new-2/ComparisonTables";

function StatCalloutCard({
  number,
  label,
  source,
}: {
  number: string;
  label: string;
  source?: string;
}) {
  return (
    <div
      className="flex flex-col gap-1 rounded-2xl px-5 py-4 sm:flex-row sm:items-center sm:gap-6"
      style={{ background: "rgba(127,48,217,0.06)", boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.12)" }}
    >
      <span className="text-[clamp(1.5rem,3vw,2rem)] font-semibold text-[#7F30D9]">{number}</span>
      <div>
        <p className="text-[14px] font-medium leading-snug text-[#171A1F]">{label}</p>
        {source && <p className="mt-1 text-[12px] text-[#8B8894]">{source}</p>}
      </div>
    </div>
  );
}

function TrustBadgesBlock({
  text,
  imageSrc,
  imageAlt,
}: {
  text: string;
  imageSrc: string;
  imageAlt: string;
}) {
  return (
    <div
      className="flex flex-col items-center gap-3.5 rounded-2xl bg-white px-5 py-5 sm:px-6"
      style={{
        boxShadow: "0 10px 28px -28px rgba(127,48,217,0.2), inset 0 0 0 1px rgba(127,48,217,0.12)",
      }}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        width={478}
        height={72}
        className="h-auto w-full max-w-[min(100%,420px)]"
      />
      <p className="text-center text-[14px] font-medium leading-snug text-[#55525B]">{text}</p>
    </div>
  );
}

function AnswerContent({ blocks }: { blocks: FaqAnswerBlock[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, i) => {
        if (block.type === "paragraph") {
          return (
            <p key={i} className="text-[15px] leading-relaxed text-[#55525B]">
              {block.text}
            </p>
          );
        }
        if (block.type === "bullets") {
          return (
            <ul key={i} className="list-disc space-y-2 pl-5 text-[15px] text-[#55525B]">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        if (block.type === "numbered") {
          return (
            <ol key={i} className="list-decimal space-y-2 pl-5 text-[15px] text-[#55525B]">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          );
        }
        if (block.type === "stat") {
          return (
            <StatCalloutCard
              key={i}
              number={block.callout.number}
              label={block.callout.label}
              source={block.callout.source}
            />
          );
        }
        if (block.type === "trustBadges") {
          return (
            <TrustBadgesBlock
              key={i}
              text={block.text}
              imageSrc={block.imageSrc}
              imageAlt={block.imageAlt}
            />
          );
        }
        if (block.type === "chatgptComparison") {
          return <ChatgptComparisonTable key={i} />;
        }
        if (block.type === "tcoComparison") {
          return <TcoComparisonTable key={i} />;
        }
        if (block.type === "cta") {
          const cls = block.cta.primary ? "btn-primary" : "btn-secondary";
          const isHash = block.cta.target.startsWith("#");
          return isHash ? (
            <button
              key={i}
              type="button"
              onClick={() => {
                const id = block.cta.target.replace(/^#/, "");
                const el = document.getElementById(id);
                if (el) {
                  const top = el.getBoundingClientRect().top + window.scrollY - 80;
                  window.scrollTo({ top, behavior: "smooth" });
                }
              }}
              className={`${cls} mt-2 h-11 px-5 text-[13px]`}
            >
              {block.cta.label}
            </button>
          ) : (
            <a key={i} href={block.cta.target} className={`${cls} mt-2 inline-flex h-11 px-5 text-[13px]`}>
              {block.cta.label}
            </a>
          );
        }
        if (block.type === "crossLink" || block.type === "comparisonRef") {
          const isHash = block.href.startsWith("#");
          const anchorId = block.href.replace(/^#/, "").replace("faq-tier-framework-quiz", "faq-tier-framework");
          if (isHash) {
            return (
              <button
                key={i}
                type="button"
                onClick={() => {
                  const el = document.getElementById(anchorId);
                  if (el) {
                    const top = el.getBoundingClientRect().top + window.scrollY - 80;
                    window.scrollTo({ top, behavior: "smooth" });
                  }
                }}
                className="text-[14px] font-medium text-[#7F30D9] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7F30D9]/40"
              >
                {block.label}
              </button>
            );
          }
          return (
            <a key={i} href={block.href} className="text-[14px] font-medium text-[#7F30D9] hover:underline">
              {block.label}
            </a>
          );
        }
        return null;
      })}
    </div>
  );
}

function FaqAccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FaqQuestion;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const panelId = `${item.id}-panel`;
  const buttonId = `${item.id}-button`;

  return (
    <div
      className={`overflow-hidden rounded-[20px] bg-white transition-colors ${
        isOpen ? "border-l-4 border-[#7F30D9]" : ""
      }`}
      style={{
        boxShadow: isOpen
          ? "0 10px 28px -28px rgba(127,48,217,0.2), inset 0 0 0 1px rgba(127,48,217,0.12)"
          : "0 10px 28px -28px rgba(23,26,31,0.28), inset 0 0 0 1px rgba(127,48,217,0.08)",
        background: isOpen ? "#faf8ff" : "#ffffff",
      }}
    >
      <button
        type="button"
        id={buttonId}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#faf8ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7F30D9]/40 sm:px-7 sm:py-6"
      >
        <span
          className={`text-[15px] leading-snug transition-colors sm:text-base ${
            isOpen ? "font-semibold text-[#171A1F]" : "font-medium text-[#55525B]"
          }`}
        >
          {item.question}
        </span>
        <span
          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f7f3ff] text-[#7F30D9] transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
          aria-hidden
        >
          <ChevronDown className="h-4 w-4" strokeWidth={2.5} />
        </span>
      </button>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!isOpen}
        className="grid transition-[grid-template-rows] duration-300 ease-out"
        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div className="overflow-x-auto border-t border-[rgba(127,48,217,0.08)] px-6 pb-6 pt-4 sm:px-7 sm:pb-7">
            <AnswerContent blocks={item.answer} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FaqAccordionSections({
  openIds,
  onToggle,
}: {
  openIds: Set<string>;
  onToggle: (id: string) => void;
}) {
  const content = faqNew2Content;

  return (
    <div id="faq-content" className="space-y-16">
      {content.categories.map((category) => (
        <section key={category.id} id={category.anchor} className="scroll-mt-28">
          <div className="mb-8">
            <h2 className="type-section-title text-[#171A1F]">{category.title}</h2>
            <p className="mt-3 max-w-2xl type-section-copy">{category.description}</p>
          </div>
          <div className="space-y-3">
            {category.questions.map((q) => (
              <FaqAccordionItem
                key={q.id}
                item={q}
                isOpen={openIds.has(q.id)}
                onToggle={() => onToggle(q.id)}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function getQuestionById(id: string): FaqQuestion | undefined {
  for (const cat of faqNew2Content.categories) {
    const q = cat.questions.find((item) => item.id === id);
    if (q) return q;
  }
  return undefined;
}
