"use client";

import { useMemo, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Database,
  GitBranch,
  Lock,
  Search,
  Shield,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MarketingHeroBackground from "@/components/MarketingHeroBackground";
import SectionCurve from "@/components/SectionCurve";
import { faqNewContent } from "@/data/faq-new";
import type { AutomationTier, ContentBlock, FaqItem } from "@/data/faq-new";
import {
  CardSurface,
  ContentBlocks,
  fade,
  IconBadge,
  ProseParagraph,
  SectionIntro,
  ease,
} from "@/components/faq-new/shared";

function FaqAccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
  id,
}: {
  question: string;
  answer: ContentBlock[];
  isOpen: boolean;
  onToggle: () => void;
  id: string;
}) {
  return (
    <div
      className="overflow-hidden rounded-[20px] bg-white"
      style={{
        boxShadow: "0 10px 28px -28px rgba(23,26,31,0.28), inset 0 0 0 1px rgba(127,48,217,0.08)",
      }}
    >
      <button
        type="button"
        id={`${id}-button`}
        aria-expanded={isOpen}
        aria-controls={`${id}-panel`}
        onClick={onToggle}
        className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#faf8ff] sm:px-7 sm:py-6"
      >
        <span className="text-[15px] font-semibold leading-snug text-[#171A1F] sm:text-base">
          {question}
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
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-button`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease }}
            className="overflow-hidden"
          >
            <div className="border-t border-[rgba(127,48,217,0.08)] px-6 pb-6 pt-4 sm:px-7 sm:pb-7">
              <ContentBlocks blocks={answer} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TierPanel({ tier, isActive }: { tier: AutomationTier; isActive: boolean }) {
  if (!isActive) return null;

  return (
    <motion.div
      key={tier.tier}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease }}
      className="mt-8"
    >
      <CardSurface>
        <p className="mb-2 text-[13px] font-bold uppercase tracking-[0.12em] text-[#7F30D9]">
          {tier.tagline}
        </p>
        <p className="mb-6 text-[14px] font-medium text-[#8B8894]">
          <span className="text-[#171A1F]">Best for:</span> {tier.bestFor}
        </p>
        <ProseParagraph className="mb-6">{tier.definition}</ProseParagraph>
        <ul className="mb-8 grid gap-3 sm:grid-cols-2">
          {tier.bullets.map((b) => (
            <li
              key={b.label}
              className="rounded-xl bg-[#faf8ff] px-4 py-3"
              style={{ boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.08)" }}
            >
              <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#7F30D9]">
                {b.label}
              </span>
              <span className="mt-1 block text-[14px] text-[#55525B]">{b.value}</span>
            </li>
          ))}
        </ul>
        <div
          className="mb-6 rounded-2xl px-5 py-4"
          style={{
            background: "linear-gradient(135deg, #fbf8ff 0%, #f7f3ff 100%)",
            boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.06)",
          }}
        >
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#7F30D9]">
            {tier.exampleTitle}
          </p>
          <ProseParagraph>{tier.example}</ProseParagraph>
        </div>
        <ProseParagraph className="mb-4">{tier.valueDelivered}</ProseParagraph>
        {tier.closing && <ProseParagraph className="font-medium text-[#171A1F]">{tier.closing}</ProseParagraph>}
      </CardSurface>
    </motion.div>
  );
}

export default function FaqNewPage() {
  const content = faqNewContent;
  const ctaRef = useRef<HTMLDivElement>(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: "-80px" });
  const [activeTier, setActiveTier] = useState(1);
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [faqSearch, setFaqSearch] = useState("");

  const filteredFaq = useMemo(() => {
    const q = faqSearch.trim().toLowerCase();
    if (!q) return content.faq.items;
    return content.faq.items.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.answer.some((b) => b.type === "paragraph" && b.text.toLowerCase().includes(q)),
    );
  }, [content.faq.items, faqSearch]);

  const faqByCategory = useMemo(() => {
    const map = new Map<string, FaqItem[]>();
    for (const item of filteredFaq) {
      const list = map.get(item.category) ?? [];
      list.push(item);
      map.set(item.category, list);
    }
    return map;
  }, [filteredFaq]);

  let faqIndex = 0;

  return (
    <main className="min-h-screen bg-[#fafbff]">
      <Navbar />

      {/* SECTION 1 — HERO */}
      <section
        className="relative isolate grid min-h-[calc(100svh-4rem)] place-items-center overflow-hidden pt-16"
        style={{ background: "linear-gradient(135deg, #ffffff 0%, #f7f3ff 45%, #edf6ff 100%)" }}
      >
        <MarketingHeroBackground />
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <motion.div {...fade(0)}>
                <div className="badge-pill mb-6">
                  <span>{content.hero.badge}</span>
                </div>
              </motion.div>
              <motion.h1
                {...fade(0.08)}
                className="text-[clamp(2rem,4.8vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#171A1F]"
              >
                <span className="gradient-text">{content.hero.headline}</span>
              </motion.h1>
              <motion.p {...fade(0.14)} className="mt-5 type-section-copy">
                {content.hero.subheadline}
              </motion.p>
              <motion.div {...fade(0.22)} className="mt-6 max-w-xl space-y-4">
                {content.hero.blocks.slice(0, 2).map((b) =>
                  b.type === "paragraph" ? (
                    <ProseParagraph key={b.text.slice(0, 24)}>{b.text}</ProseParagraph>
                  ) : null,
                )}
              </motion.div>
              <motion.div {...fade(0.3)} className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a href={content.hero.primaryCtaHref} className="btn-primary group min-w-[200px]">
                  <span>{content.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                  <span className="gradient-bar" />
                </a>
                <a href={content.hero.secondaryCtaHref} className="btn-secondary min-w-[200px]">
                  {content.hero.secondaryCta}
                </a>
              </motion.div>
            </div>
            <motion.div
              {...fade(0.2)}
              className="relative hidden lg:block"
              aria-hidden
            >
              <div
                className="relative aspect-square max-h-[420px] overflow-hidden rounded-[32px]"
                style={{
                  background: "linear-gradient(145deg, #f7f3ff 0%, #edf6ff 50%, #ffffff 100%)",
                  boxShadow: "0 32px 80px -40px rgba(127,48,217,0.35), inset 0 0 0 1px rgba(127,48,217,0.12)",
                }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8">
                  {["Goal", "Context", "Reasoning", "Execution", "Validation"].map((step, i) => (
                    <div key={step} className="flex w-full max-w-[280px] items-center gap-3">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[12px] font-bold text-white"
                        style={{ background: "linear-gradient(135deg, #366BFF, #7F30D9)" }}
                      >
                        {i + 1}
                      </span>
                      <span className="flex-1 rounded-xl bg-white/80 px-4 py-2.5 text-[13px] font-semibold text-[#171A1F] shadow-sm">
                        {step}
                      </span>
                      {i < 4 && (
                        <span className="absolute left-1/2 mt-12 h-4 w-px bg-[#7F30D9]/20" style={{ top: `${18 + i * 18}%` }} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <SectionCurve from="#edf6ff" to="#ffffff" variant="sweep-right" />

      {/* SECTION 2 — AUTOMATION GAP */}
      <section className="px-4 py-[100px] sm:px-6 lg:px-10 lg:py-[120px]" style={{ background: "#ffffff" }}>
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-14">
            <SectionIntro
              label={content.automationGap.label}
              title={content.automationGap.title}
              description={content.automationGap.description}
            />
          </div>
          <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
            {content.automationGap.columns.map((col) => (
              <CardSurface key={col.title} highlight={"highlight" in col && col.highlight}>
                <h3 className="type-card-title text-[#171A1F]">{col.title}</h3>
                <p className="mt-1 text-[13px] font-medium text-[#7F30D9]">{col.subtitle}</p>
                <ul className="mt-6 space-y-3">
                  {col.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[14px] leading-relaxed text-[#55525B]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7F30D9]" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardSurface>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-3xl text-center type-section-copy">
            {content.automationGap.comparisonNote}
          </p>
        </div>
      </section>

      <SectionCurve from="#ffffff" to="#fafbff" variant="sweep-left" />

      {/* SECTION 3 — HOW ODIN WORKS */}
      <section className="px-4 py-[100px] sm:px-6 lg:px-10 lg:py-[120px]" style={{ background: "#fafbff" }}>
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-14">
            <SectionIntro
              label={content.howItWorks.label}
              title={content.howItWorks.title}
              description={content.howItWorks.description}
            />
          </div>
          <ol className="relative grid gap-4 sm:grid-cols-5 sm:gap-3">
            {content.howItWorks.steps.map((step, i) => (
              <motion.li
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease }}
                className="relative flex flex-col rounded-[20px] bg-white p-5 sm:p-6"
                style={{ boxShadow: "0 12px 36px -28px rgba(23,26,31,0.2), inset 0 0 0 1px rgba(127,48,217,0.08)" }}
              >
                <span className="mb-3 inline-flex w-fit rounded-full bg-[#f7f3ff] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#7F30D9]">
                  {step.step}
                </span>
                <h3 className="text-[15px] font-semibold text-[#171A1F]">{step.title}</h3>
                <p className="mt-3 text-[13px] leading-relaxed text-[#55525B]">{step.body}</p>
                {i < content.howItWorks.steps.length - 1 && (
                  <ArrowRight
                    className="absolute -right-2 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-[#7F30D9]/40 sm:block lg:-right-3"
                    aria-hidden
                  />
                )}
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <SectionCurve from="#fafbff" to="#ffffff" variant="ribbon" />

      {/* SECTION 4 — TRUST LAYER */}
      <section className="px-4 py-[100px] sm:px-6 lg:px-10 lg:py-[120px]" style={{ background: "#ffffff" }}>
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-12">
            <SectionIntro label={content.trustLayer.label} title={content.trustLayer.title} />
          </div>
          <ProseParagraph className="mx-auto mb-6 max-w-3xl text-center">{content.trustLayer.intro}</ProseParagraph>
          {content.trustLayer.context.map((p) => (
            <ProseParagraph key={p.slice(0, 32)} className="mx-auto mb-4 max-w-3xl text-center">
              {p}
            </ProseParagraph>
          ))}
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {content.trustLayer.cards.map((card) => (
              <CardSurface key={card.title}>
                <IconBadge>
                  <Shield className="h-5 w-5" />
                </IconBadge>
                <h3 className="mt-4 type-card-title">{card.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#55525B]">{card.body}</p>
              </CardSurface>
            ))}
          </div>
          <ProseParagraph className="mx-auto mt-10 max-w-3xl text-center">{content.trustLayer.closing}</ProseParagraph>
        </div>
      </section>

      <SectionCurve from="#ffffff" to="#fafbff" variant="sweep-right" />

      {/* SECTION 5 — MEMORY LAYER */}
      <section className="px-4 py-[100px] sm:px-6 lg:px-10 lg:py-[120px]" style={{ background: "#fafbff" }}>
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-12">
            <SectionIntro label={content.memoryLayer.label} title={content.memoryLayer.title} />
          </div>
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <ProseParagraph>{content.memoryLayer.intro}</ProseParagraph>
            {content.memoryLayer.context.map((p) => (
              <ProseParagraph key={p.slice(0, 24)}>{p}</ProseParagraph>
            ))}
            <ul className="list-disc space-y-2 pl-5 text-left text-[15px] text-[#55525B]">
              {content.memoryLayer.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <ProseParagraph>{content.memoryLayer.stat}</ProseParagraph>
          </div>
          <div className="mt-14 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
            {content.memoryLayer.flow.map((node, i) => (
              <div key={node.label} className="flex flex-1 flex-col items-center sm:flex-row">
                <div
                  className="w-full rounded-2xl bg-white px-5 py-5 text-center sm:min-w-[160px]"
                  style={{ boxShadow: "0 12px 36px -28px rgba(127,48,217,0.25), inset 0 0 0 1px rgba(127,48,217,0.1)" }}
                >
                  <Database className="mx-auto mb-2 h-5 w-5 text-[#7F30D9]" />
                  <p className="font-semibold text-[#171A1F]">{node.label}</p>
                  <p className="mt-1 text-[12px] text-[#55525B]">{node.detail}</p>
                </div>
                {i < content.memoryLayer.flow.length - 1 && (
                  <ArrowRight className="mx-auto my-2 h-5 w-5 shrink-0 rotate-90 text-[#7F30D9]/50 sm:rotate-0" aria-hidden />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionCurve from="#fafbff" to="#ffffff" variant="sweep-left" />

      {/* SECTION 6 — NO-CODE BUILDER */}
      <section className="px-4 py-[100px] sm:px-6 lg:px-10 lg:py-[120px]" style={{ background: "#ffffff" }}>
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-12">
            <SectionIntro
              label={content.noCodeBuilder.label}
              title={content.noCodeBuilder.title}
              description={content.noCodeBuilder.intro}
            />
          </div>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {content.noCodeBuilder.steps.map((step) => (
              <li
                key={step.number}
                className="relative rounded-[24px] bg-[#faf8ff] p-6"
                style={{ boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.1)" }}
              >
                <span
                  className="mb-4 flex h-10 w-10 items-center justify-center rounded-full text-[15px] font-bold text-white"
                  style={{ background: "linear-gradient(135deg, #366BFF, #7F30D9)" }}
                >
                  {step.number}
                </span>
                <h3 className="font-semibold text-[#171A1F]">{step.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#55525B]">{step.body}</p>
              </li>
            ))}
          </ol>
          <ProseParagraph className="mx-auto mt-10 max-w-3xl text-center">{content.noCodeBuilder.closing}</ProseParagraph>
          <p className="mt-4 text-center text-[14px] font-medium text-[#7F30D9]">{content.noCodeBuilder.related}</p>
        </div>
      </section>

      <SectionCurve from="#ffffff" to="#fafbff" variant="ribbon" />

      {/* SECTION 7 — ORCHESTRATION */}
      <section className="relative overflow-hidden px-4 py-[100px] sm:px-6 lg:px-10 lg:py-[120px]" style={{ background: "#fafbff" }}>
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(127,48,217,0.1) 0%, transparent 55%)" }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-[1280px]">
          <div className="mb-12">
            <SectionIntro label={content.orchestration.label} title={content.orchestration.title} />
          </div>
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <ProseParagraph>{content.orchestration.intro}</ProseParagraph>
            {content.orchestration.context.map((p) => (
              <ProseParagraph key={p.slice(0, 24)}>{p}</ProseParagraph>
            ))}
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {content.orchestration.integrations.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-2xl bg-white p-5"
                style={{ boxShadow: "0 12px 32px -24px rgba(127,48,217,0.2), inset 0 0 0 1px rgba(127,48,217,0.08)" }}
              >
                <GitBranch className="mt-0.5 h-5 w-5 shrink-0 text-[#7F30D9]" />
                <span className="text-[14px] leading-relaxed text-[#55525B]">{item}</span>
              </div>
            ))}
          </div>
          <ProseParagraph className="mx-auto mt-10 max-w-3xl text-center">{content.orchestration.closing}</ProseParagraph>
        </div>
      </section>

      <SectionCurve from="#fafbff" to="#ffffff" variant="sweep-right" />

      {/* SECTION 8 — MATURITY FRAMEWORK (centerpiece) */}
      <section
        id="maturity-framework"
        className="scroll-mt-24 px-4 py-[100px] sm:px-6 lg:px-10 lg:py-[140px]"
        style={{ background: "#ffffff" }}
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-10">
            <SectionIntro
              label={content.maturityIntro.label}
              title={content.maturityIntro.title}
              titleId="maturity-heading"
            />
            <p className="mx-auto mt-4 max-w-2xl text-center text-[18px] font-semibold text-[#7F30D9]">
              {content.maturityIntro.subtitle}
            </p>
            <ul className="mx-auto mt-6 max-w-2xl space-y-2 text-center">
              {content.maturityIntro.tiersOverview.map((t) => (
                <li key={t} className="text-[15px] font-medium text-[#55525B]">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="mx-auto mb-12 max-w-3xl space-y-4">
            {content.maturityIntro.bridge.map((p) => (
              <ProseParagraph key={p.slice(0, 40)} className="text-center">
                {p}
              </ProseParagraph>
            ))}
          </div>

          {/* Progression bar */}
          <div
            className="mb-8 hidden h-2 overflow-hidden rounded-full sm:block"
            style={{ background: "rgba(127,48,217,0.1)" }}
            role="presentation"
          >
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #366BFF, #7F30D9)" }}
              initial={{ width: "33%" }}
              animate={{ width: activeTier === 1 ? "33%" : activeTier === 2 ? "66%" : "100%" }}
              transition={{ duration: 0.5, ease }}
            />
          </div>

          <div
            className="flex flex-col gap-3 sm:flex-row sm:gap-4"
            role="tablist"
            aria-label="Automation maturity tiers"
          >
            {content.tiers.map((tier) => (
              <button
                key={tier.tier}
                type="button"
                role="tab"
                aria-selected={activeTier === tier.tier}
                aria-controls={`tier-panel-${tier.tier}`}
                id={`tier-tab-${tier.tier}`}
                onClick={() => setActiveTier(tier.tier)}
                className={`flex-1 rounded-[20px] px-5 py-5 text-left transition-all ${
                  activeTier === tier.tier
                    ? "text-white shadow-lg"
                    : "bg-[#faf8ff] text-[#171A1F] hover:bg-[#f3edff]"
                }`}
                style={
                  activeTier === tier.tier
                    ? { background: "linear-gradient(135deg, #366BFF 0%, #7F30D9 100%)" }
                    : { boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.12)" }
                }
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] opacity-90">
                  Tier {tier.tier}
                </span>
                <span className="mt-1 block text-[16px] font-semibold">{tier.shortTitle}</span>
                <span className={`mt-1 block text-[12px] ${activeTier === tier.tier ? "text-white/85" : "text-[#7F30D9]"}`}>
                  {tier.subtitle}
                </span>
              </button>
            ))}
          </div>

          {content.tiers.map((tier) => (
            <div
              key={tier.tier}
              id={`tier-panel-${tier.tier}`}
              role="tabpanel"
              aria-labelledby={`tier-tab-${tier.tier}`}
              hidden={activeTier !== tier.tier}
            >
              <TierPanel tier={tier} isActive={activeTier === tier.tier} />
            </div>
          ))}

          {/* Selection matrix */}
          <div className="mt-16">
            <h3 className="mb-8 text-center type-section-title text-[#171A1F]">
              {content.selectionMatrix.title}
            </h3>
            <div className="overflow-x-auto rounded-[24px] bg-white" style={{ boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.08)" }}>
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[rgba(127,48,217,0.1)] bg-[#faf8ff]">
                    {content.selectionMatrix.headers.map((h) => (
                      <th key={h || "row"} scope="col" className="px-4 py-4 text-[11px] font-bold uppercase tracking-[0.1em] text-[#7F30D9] lg:px-6">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {content.selectionMatrix.rows.map((row) => (
                    <tr key={row.label} className="border-b border-[rgba(127,48,217,0.06)]">
                      <td className="px-4 py-4 font-semibold text-[#171A1F] lg:px-6">{row.label}</td>
                      {row.values.map((v, i) => (
                        <td key={i} className="px-4 py-4 text-[#55525B] lg:px-6">
                          {v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <SectionCurve from="#ffffff" to="#fafbff" variant="sweep-left" />

      {/* SECTION 9 — CASE STUDIES */}
      <section className="px-4 py-[100px] sm:px-6 lg:px-10 lg:py-[120px]" style={{ background: "#fafbff" }}>
        <div className="mx-auto max-w-[1280px]">
          <SectionIntro label="Real-World Examples" title="Proven Outcomes Across Every Tier" />
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {content.caseStudies.map((cs) => (
              <CardSurface key={cs.title}>
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7F30D9]">
                  Tier {cs.tier}
                </span>
                <h3 className="mt-2 type-card-title">{cs.title}</h3>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#fff5f5] px-3 py-3">
                    <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#8B8894]">Before</p>
                    <p className="mt-1 text-[13px] font-medium text-[#171A1F]">{cs.beforeLabel}</p>
                  </div>
                  <div className="rounded-xl bg-[#f0fdf4] px-3 py-3">
                    <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#7F30D9]">After</p>
                    <p className="mt-1 text-[13px] font-medium text-[#171A1F]">{cs.afterLabel}</p>
                  </div>
                </div>
                <ProseParagraph className="mt-5">{cs.scenario}</ProseParagraph>
                <ProseParagraph className="mt-4 font-medium text-[#171A1F]">{cs.outcome}</ProseParagraph>
              </CardSurface>
            ))}
          </div>
        </div>
      </section>

      <SectionCurve from="#fafbff" to="#ffffff" variant="ribbon" />

      {/* SECTION 10 — LEGACY COMPARISON */}
      <section className="px-4 py-[100px] sm:px-6 lg:px-10 lg:py-[120px]" style={{ background: "#ffffff" }}>
        <div className="mx-auto max-w-[1280px]">
          <SectionIntro
            label={content.legacyComparison.label}
            title={content.legacyComparison.title}
            description={content.legacyComparison.intro}
          />
          <div className="mt-12 overflow-x-auto rounded-[24px] bg-white" style={{ boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.08)" }}>
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b bg-[#faf8ff]">
                  {content.legacyComparison.table.headers.map((h) => (
                    <th key={h} scope="col" className="px-5 py-4 text-[11px] font-bold uppercase tracking-[0.1em] text-[#7F30D9]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {content.legacyComparison.table.rows.map((row) => (
                  <tr
                    key={row.platform}
                    className={`border-b ${row.highlight ? "bg-[#faf8ff]" : ""}`}
                  >
                    <td className="px-5 py-5 font-semibold text-[#171A1F]">{row.platform}</td>
                    <td className="px-5 py-5 text-[#55525B]">{row.cost}</td>
                    <td className="px-5 py-5 text-[#55525B]">{row.time}</td>
                    <td className="px-5 py-5 text-[#55525B]">{row.resources}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mx-auto mt-10 max-w-3xl space-y-4">
            {content.legacyComparison.notes.map((n) => (
              <ProseParagraph key={n.slice(0, 40)}>{n}</ProseParagraph>
            ))}
          </div>
          <div className="mt-16">
            <h3 className="mb-4 text-center text-[22px] font-semibold text-[#171A1F]">
              {content.legacyComparison.copilotTable.title}
            </h3>
            <ProseParagraph className="mx-auto mb-8 max-w-3xl text-center">
              {content.legacyComparison.copilotTable.intro}
            </ProseParagraph>
            <div className="overflow-x-auto rounded-[24px] bg-white" style={{ boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.08)" }}>
              <table className="w-full min-w-[560px] border-collapse text-sm">
                <thead>
                  <tr className="border-b bg-[#faf8ff]">
                    {content.legacyComparison.copilotTable.headers.map((h) => (
                      <th key={h} className="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-[0.1em] text-[#7F30D9]">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {content.legacyComparison.copilotTable.rows.map((row) => (
                    <tr key={row.capability} className="border-b">
                      <td className="px-5 py-4 font-medium text-[#171A1F]">{row.capability}</td>
                      <td className="px-5 py-4 text-[#55525B]">{row.chatgpt}</td>
                      <td className="px-5 py-4 font-semibold text-[#7F30D9]">{row.odin}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <SectionCurve from="#ffffff" to="#fafbff" variant="sweep-right" />

      {/* SECTION 11 — SECURITY */}
      <section className="px-4 py-[100px] sm:px-6 lg:px-10 lg:py-[120px]" style={{ background: "#fafbff" }}>
        <div className="mx-auto max-w-[1280px]">
          <SectionIntro label={content.security.label} title={content.security.title} description={content.security.intro} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {content.security.cards.map((card) => (
              <CardSurface key={card.title}>
                <Lock className="h-6 w-6 text-[#7F30D9]" />
                <h3 className="mt-4 type-card-title">{card.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#55525B]">{card.body}</p>
              </CardSurface>
            ))}
          </div>
          <ProseParagraph className="mx-auto mt-10 max-w-3xl text-center">{content.security.closing}</ProseParagraph>
        </div>
      </section>

      <SectionCurve from="#fafbff" to="#ffffff" variant="sweep-left" />

      {/* SECTION 12 — DEPLOYMENT */}
      <section className="px-4 py-[100px] sm:px-6 lg:px-10 lg:py-[120px]" style={{ background: "#ffffff" }}>
        <div className="mx-auto max-w-[1280px]">
          <SectionIntro
            label={content.deployment.label}
            title={content.deployment.title}
            description={content.deployment.intro}
          />
          <ProseParagraph className="mx-auto mb-12 max-w-3xl text-center">{content.deployment.context}</ProseParagraph>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {content.deployment.timeline.map((step, i) => (
              <li key={step.phase} className="relative">
                <div
                  className="rounded-[24px] bg-[#faf8ff] p-6 h-full"
                  style={{ boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.1)" }}
                >
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7F30D9]">
                    {step.phase}
                  </span>
                  <h3 className="mt-2 font-semibold text-[#171A1F]">{step.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-[#55525B]">{step.body}</p>
                </div>
                {i < content.deployment.timeline.length - 1 && (
                  <Workflow className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-[#7F30D9]/30 lg:block" aria-hidden />
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <SectionCurve from="#ffffff" to="#fafbff" variant="ribbon" />

      {/* SECTION 13 — PRICING */}
      <section id="pricing" className="scroll-mt-24 px-4 py-[100px] sm:px-6 lg:px-10 lg:py-[120px]" style={{ background: "#fafbff" }}>
        <div className="mx-auto max-w-[800px] text-center">
          <SectionIntro label={content.pricing.label} title={content.pricing.title} />
          <CardSurface highlight className="mt-12 text-center">
            <Sparkles className="mx-auto h-8 w-8 text-[#7F30D9]" />
            <p className="mt-6 text-[clamp(1.5rem,3vw,2rem)] font-semibold leading-snug text-[#171A1F]">
              {content.pricing.headline}
            </p>
            <p className="mt-4 type-section-copy">{content.pricing.subheadline}</p>
            <p className="mt-8 type-card-copy text-[15px] leading-relaxed">{content.pricing.includes}</p>
            <p className="mt-6 text-[14px] font-medium text-[#7F30D9]">{content.pricing.related}</p>
          </CardSurface>
        </div>
      </section>

      <SectionCurve from="#fafbff" to="#ffffff" variant="sweep-right" />

      {/* SECTION 14 — FAQ */}
      <section id="faq" className="scroll-mt-24 px-4 py-[100px] sm:px-6 lg:px-10 lg:py-[120px]" style={{ background: "#ffffff" }}>
        <div className="mx-auto w-full max-w-[900px]">
          <SectionIntro
            label={content.faq.label}
            title={content.faq.title}
            description={content.faq.description}
            titleId="faq-heading"
          />
          <div className="relative mx-auto mt-10 max-w-xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#8B8894]" aria-hidden />
            <input
              type="search"
              value={faqSearch}
              onChange={(e) => setFaqSearch(e.target.value)}
              placeholder="Search questions..."
              aria-label="Search FAQ"
              className="w-full rounded-2xl border border-[rgba(127,48,217,0.12)] bg-[#faf8ff] py-3.5 pl-12 pr-4 text-[15px] text-[#171A1F] outline-none transition-shadow focus:ring-2 focus:ring-[#7F30D9]/25"
            />
          </div>
          {filteredFaq.length === 0 ? (
            <p className="mt-10 text-center text-[#55525B]">No questions match your search.</p>
          ) : (
            <div className="mt-12 space-y-12">
              {Array.from(faqByCategory.entries()).map(([category, items]) => (
                <div key={category}>
                  <h3 className="mb-5 text-[13px] font-bold uppercase tracking-[0.14em] text-[#7F30D9]">
                    {category}
                  </h3>
                  <div className="space-y-3">
                    {items.map((item) => {
                      const id = `faq-new-${faqIndex}`;
                      const isOpen = openFaq === id;
                      faqIndex += 1;
                      return (
                        <FaqAccordionItem
                          key={item.question}
                          id={id}
                          question={item.question}
                          answer={item.answer}
                          isOpen={isOpen}
                          onToggle={() => setOpenFaq(isOpen ? null : id)}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <SectionCurve from="#ffffff" to="#eef5ff" variant="sweep-left" />

      {/* SECTION 15 — FINAL CTA */}
      <section
        id="cta"
        ref={ctaRef}
        className="relative scroll-mt-24 overflow-hidden px-4 py-[120px] sm:px-6 lg:px-10"
        style={{ background: "linear-gradient(160deg, #ffffff 0%, #f5f0ff 45%, #eef5ff 100%)" }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(127,48,217,0.12) 0%, transparent 65%)" }}
          aria-hidden
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={ctaInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease }}
          className="relative mx-auto max-w-[900px] text-center"
        >
          <p className="section-label mb-4">{content.cta.label}</p>
          <h2 className="type-section-title text-[#171A1F]">{content.cta.title}</h2>
          <p className="mt-5 type-section-copy">{content.cta.description}</p>
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {content.cta.actions.map((action) => (
              <a
                key={action.label}
                href={action.href}
                className="group flex flex-col rounded-[24px] bg-white p-6 text-left transition-shadow hover:shadow-lg"
                style={{ boxShadow: "0 12px 36px -24px rgba(127,48,217,0.25), inset 0 0 0 1px rgba(127,48,217,0.1)" }}
              >
                <span className="font-semibold text-[#171A1F] group-hover:text-[#7F30D9]">{action.label}</span>
                <span className="mt-2 text-[14px] text-[#55525B]">{action.description}</span>
                <Zap className="mt-4 h-5 w-5 text-[#7F30D9] opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Sources */}
      <section className="border-t border-[rgba(127,48,217,0.08)] bg-white px-4 py-12 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[900px]">
          <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#8B8894]">Sources</p>
          <ul className="mt-3 space-y-1 text-[13px] text-[#55525B]">
            {content.sources.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <p className="mt-6 text-[13px] text-[#8B8894]">{content.footerNote}</p>
          <p className="mt-1 text-[13px] text-[#8B8894]">{content.editorial}</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
