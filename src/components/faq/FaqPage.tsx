"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MarketingHeroBackground from "@/components/MarketingHeroBackground";
import SectionCurve from "@/components/SectionCurve";
import { faqPageContent } from "@/data/faq";
import ProcessTypeCard from "@/components/faq/ProcessTypeCard";
import AutomationCategorizationMatrix from "@/components/faq/AutomationCategorizationMatrix";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

function RichText({ text }: { text: string }) {
  const paragraphs = text.split("\n\n");

  return (
    <>
      {paragraphs.map((paragraph, pIndex) => {
        const parts = paragraph.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p
            key={pIndex}
            className={`type-card-copy text-[15px] leading-relaxed text-[#55525B] ${
              pIndex > 0 ? "mt-4" : ""
            }`}
          >
            {parts.map((part, i) =>
              part.startsWith("**") && part.endsWith("**") ? (
                <strong key={i} className="font-semibold text-[#171A1F]">
                  {part.slice(2, -2)}
                </strong>
              ) : (
                <span key={i}>{part}</span>
              )
            )}
          </p>
        );
      })}
    </>
  );
}

function SectionIntro({
  label,
  title,
  description,
  titleId,
  className = "",
}: {
  label: string;
  title: string;
  description?: string;
  titleId?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className={`mx-auto max-w-3xl text-center ${className}`}>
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
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.16, ease }}
          className="mt-4 type-section-copy"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}

function FaqAccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
  id,
}: {
  question: string;
  answer: string;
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
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
          </svg>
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
              <RichText text={answer} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqPage() {
  const content = faqPageContent;
  const ctaRef = useRef<HTMLDivElement>(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: "-80px" });
  const [openItem, setOpenItem] = useState<string | null>(null);

  let itemIndex = 0;

  return (
    <main className="min-h-screen bg-[#fafbff]">
      <Navbar />

      {/* Hero */}
      <section
        className="relative isolate grid min-h-[calc(100svh-4rem)] place-items-center overflow-hidden pt-16"
        style={{ background: "linear-gradient(135deg, #ffffff 0%, #f7f3ff 45%, #edf6ff 100%)" }}
      >
        <MarketingHeroBackground />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <motion.div {...fade(0)}>
              <div className="badge-pill mb-6">
                <span>{content.hero.badge}</span>
              </div>
            </motion.div>

            <motion.h1
              {...fade(0.08)}
              className="mx-auto max-w-3xl text-center text-[clamp(2rem,5.2vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.035em]"
            >
              <span className="gradient-text">{content.hero.title}</span>
            </motion.h1>

            <motion.p {...fade(0.16)} className="mx-auto mt-6 max-w-2xl type-section-copy">
              {content.hero.description}
            </motion.p>

            <motion.div {...fade(0.28)} className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
              <a href={content.hero.primaryCtaHref} className="btn-primary group min-w-[240px]">
                <span>{content.hero.primaryCta}</span>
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
              <a href="#faq" className="btn-secondary min-w-[200px]">
                Browse questions
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      <SectionCurve from="#edf6ff" to="#ffffff" variant="sweep-right" />

      {/* FAQ */}
      <section
        id="faq"
        className="scroll-mt-24 px-4 py-[100px] sm:px-6 lg:px-10 lg:py-[120px]"
        style={{ background: "#ffffff" }}
      >
        <div className="mx-auto w-full max-w-[900px]">
          <div className="mb-14 lg:mb-16">
            <SectionIntro
              label={content.faq.label}
              titleId="faq-heading"
              title={content.faq.title}
              description={content.faq.description}
            />
          </div>

          <div className="space-y-12">
            {content.faq.categories.map((category) => (
              <div key={category.title}>
                <h3 className="mb-5 text-center text-[13px] font-bold uppercase tracking-[0.14em] text-[#7F30D9] sm:text-left">
                  {category.title}
                </h3>
                <div className="space-y-3">
                  {category.items.map((item) => {
                    const id = `faq-item-${itemIndex}`;
                    const isOpen = openItem === id;
                    itemIndex += 1;
                    return (
                      <FaqAccordionItem
                        key={item.question}
                        id={id}
                        question={item.question}
                        answer={item.answer}
                        isOpen={isOpen}
                        onToggle={() => setOpenItem(isOpen ? null : id)}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionCurve from="#ffffff" to="#fafbff" variant="sweep-left" />

      {/* Process framework */}
      <section
        id="processes"
        className="relative scroll-mt-24 px-4 py-[100px] sm:px-6 lg:px-10 lg:py-[120px]"
        style={{ background: "#fafbff" }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(127,48,217,0.08) 0%, transparent 55%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto w-full max-w-[1280px]">
          <div className="mb-10 lg:mb-12">
            <SectionIntro
              label={content.processes.label}
              titleId="processes-heading"
              title={content.processes.title}
              description={content.processes.description}
              className="max-w-4xl"
            />
          </div>

          <ul className="grid gap-6 lg:gap-8">
            {content.processes.types.map((process, i) => (
              <ProcessTypeCard key={process.title} process={process} index={i} />
            ))}
          </ul>
        </div>
      </section>

      <SectionCurve from="#fafbff" to="#ffffff" variant="ribbon" />

      {/* Matrix */}
      <section
        id="matrix"
        className="scroll-mt-24 px-4 py-[100px] sm:px-6 lg:px-10 lg:py-[120px]"
        style={{ background: "#ffffff" }}
      >
        <div className="mx-auto w-full max-w-[1280px]">
          <div className="mb-12 lg:mb-14">
            <SectionIntro
              label={content.matrix.label}
              titleId="matrix-heading"
              title={content.matrix.title}
              description={content.matrix.description}
            />
          </div>

          <AutomationCategorizationMatrix
            headers={content.matrix.headers}
            rows={content.matrix.rows}
          />
        </div>
      </section>

      <SectionCurve from="#ffffff" to="#eef5ff" variant="sweep-right" />

      {/* CTA */}
      <section
        id="cta"
        ref={ctaRef}
        className="relative scroll-mt-24 overflow-hidden px-4 py-[120px] sm:px-6 lg:px-10"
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
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={ctaInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease }}
          className="relative mx-auto flex max-w-[720px] flex-col items-center text-center"
        >
          <p className="section-label mb-4">{content.cta.label}</p>
          <h2 className="type-section-title text-[#171A1F]">{content.cta.title}</h2>
          <p className="mt-5 type-section-copy">{content.cta.description}</p>
          <a href={content.cta.buttonHref} className="btn-primary group mt-10 min-w-[240px]">
            {content.cta.button}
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
        </motion.div>
      </section>

      <SectionCurve from="#eef5ff" to="#ffffff" variant="ribbon" />
      <Footer />
    </main>
  );
}
