"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Calendar, FileText, Rocket } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MarketingHeroBackground from "@/components/MarketingHeroBackground";
import SectionCurve from "@/components/SectionCurve";
import { faqNew2Content, FAQ_URLS } from "@/data/faq-new-2";
import FaqAccordionSections from "@/components/faq-new-2/FaqAccordionSections";
import SectionTransitionBridge from "@/components/faq-new-2/SectionTransitionBridge";
import TierFrameworkSection from "@/components/faq-new-2/TierFrameworkSection";
import StickyCtaBar from "@/components/faq-new-2/StickyCtaBar";
import { HEADER_OFFSET, scrollToAnchor } from "@/components/faq-new-2/utils";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

const ctaIcons = {
  calendar: Calendar,
  rocket: Rocket,
  document: FileText,
} as const;

export default function FaqNew2Page() {
  const content = faqNew2Content;
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());
  const [activeTab, setActiveTab] = useState(content.navTabs[0].target);
  const navScrollRef = useRef<HTMLDivElement>(null);
  const [navScrolledEnd, setNavScrolledEnd] = useState(false);

  const onToggle = useCallback((id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  useEffect(() => {
    const sections = content.navTabs.map((t) => document.getElementById(t.target)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActiveTab(visible[0].target.id);
      },
      { rootMargin: `-${HEADER_OFFSET + 48}px 0px -55% 0px`, threshold: [0, 0.25, 0.5] },
    );

    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, [content.navTabs]);

  useEffect(() => {
    const el = navScrollRef.current;
    if (!el) return;
    const check = () => {
      setNavScrolledEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
    };
    check();
    el.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      el.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#fafbff] pb-20">
      <Navbar />

      {/* Hero */}
      <section
        id="faq-hero"
        className="relative isolate grid min-h-[min(720px,calc(100svh-4rem))] place-items-center overflow-hidden pt-16"
        style={{ background: "linear-gradient(135deg, #ffffff 0%, #f7f3ff 45%, #edf6ff 100%)" }}
      >
        <MarketingHeroBackground />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 py-20 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
          <div className="mx-auto flex max-w-[700px] flex-col items-center text-center">
            <motion.div {...fade(0)}>
              <div className="badge-pill mb-8">
                <span>FAQ</span>
              </div>
            </motion.div>

            <motion.h1
              {...fade(0.08)}
              className="text-[clamp(2rem,5.2vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.035em]"
            >
              <span className="gradient-text">{content.hero.headline}</span>
            </motion.h1>

            <motion.p {...fade(0.16)} className="mx-auto mt-7 max-w-2xl type-section-copy">
              {content.hero.subheadline}
            </motion.p>

            <motion.div {...fade(0.28)} className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
              <a href={FAQ_URLS.demo} className="btn-primary group min-w-[240px]">
                <span>{content.ctaFooter.cards[0].heading}</span>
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
              <button
                type="button"
                onClick={() => scrollToAnchor("faq-category-core-architecture")}
                className="btn-secondary min-w-[200px]"
              >
                Browse questions
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      <SectionCurve from="#edf6ff" to="#faf8ff" variant="sweep-right" />

      {/* Trust Bar */}
      <section
        id="faq-trust-bar"
        className="border-b border-[rgba(127,48,217,0.06)] bg-[#faf8ff] px-4 py-10 sm:px-6 lg:px-10"
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-[rgba(127,48,217,0.08)]">
            {content.trustBar.stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`text-center ${i === 4 ? "col-span-2 sm:col-span-1 lg:col-span-1" : ""} border-b border-[rgba(127,48,217,0.06)] pb-6 last:border-b-0 sm:border-b-0 lg:px-6`}
              >
                <p className="text-[clamp(1.35rem,2.8vw,1.75rem)] font-semibold text-[#171A1F]">{stat.value}</p>
                <p className="mt-1.5 text-[14px] font-medium leading-snug text-[#8B8894]">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-[11px] text-[#8B8894]">{content.trustBar.sources}</p>
        </div>
      </section>

      {/* Sticky Nav */}
      <div
        id="faq-nav"
        className="sticky top-16 z-30 border-b border-[rgba(127,48,217,0.06)] bg-[#fafbff]/90 backdrop-blur-md"
      >
        <div className="relative mx-auto max-w-[1280px]">
          <div
            ref={navScrollRef}
            className="flex items-center gap-1 overflow-x-auto scroll-smooth px-4 py-2.5 sm:gap-2 sm:px-6 lg:px-10"
            style={{ scrollSnapType: "x mandatory" }}
            role="tablist"
            aria-label="FAQ categories"
          >
            {content.navTabs.map((tab) => {
              const isActive = activeTab === tab.target;
              return (
                <button
                  key={tab.target}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={tab.target}
                  onClick={() => scrollToAnchor(tab.target)}
                  className={`relative shrink-0 rounded-full px-3.5 py-2 text-[14px] font-medium tracking-[-0.01em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7F30D9]/30 sm:px-4 ${
                    isActive
                      ? "bg-white text-[#7F30D9] shadow-[0_2px_12px_-4px_rgba(127,48,217,0.2),inset_0_0_0_1px_rgba(127,48,217,0.12)]"
                      : "text-[#8B8894] hover:bg-white/60 hover:text-[#55525B]"
                  }`}
                  style={{ scrollSnapAlign: "start" }}
                >
                  {isActive && (
                    <span
                      className="absolute -bottom-2.5 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-[#7F30D9]"
                      aria-hidden
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
          {!navScrolledEnd && (
            <div
              className="pointer-events-none absolute right-0 top-0 h-full w-10 bg-gradient-to-l from-[#fafbff] to-transparent md:hidden"
              aria-hidden
            />
          )}
        </div>
      </div>

      {/* Q&A */}
      <div className="mx-auto max-w-[900px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <FaqAccordionSections openIds={openIds} onToggle={onToggle} />
      </div>

      <SectionTransitionBridge />

      {/* Tier Framework */}
      <div className="bg-white px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1280px]">
          <TierFrameworkSection />
        </div>
      </div>

      {/* CTA Footer */}
      <section
        id="faq-cta-footer"
        className="scroll-mt-28 px-4 py-20 sm:px-6 lg:px-10"
        style={{ background: "linear-gradient(160deg, #ffffff 0%, #f5f0ff 45%, #eef5ff 100%)" }}
      >
        <div className="mx-auto max-w-[1280px] text-center">
          <h2 className="type-section-title text-[#171A1F]">{content.ctaFooter.title}</h2>
          <p className="mx-auto mt-5 max-w-2xl type-section-copy">{content.ctaFooter.description}</p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {content.ctaFooter.cards.map((card) => {
              const Icon = ctaIcons[card.icon];
              const btnClass =
                card.variant === "primary"
                  ? "btn-primary"
                  : card.variant === "secondary"
                    ? "btn-secondary"
                    : "inline-flex h-11 items-center justify-center rounded-2xl px-5 text-[13px] font-semibold text-[#7F30D9] ring-1 ring-[#7F30D9]/25 transition hover:bg-[#faf8ff]";
              return (
                <article
                  key={card.heading}
                  className="flex flex-col rounded-[24px] bg-white p-6 text-left sm:p-8"
                  style={{ boxShadow: "0 12px 36px -24px rgba(127,48,217,0.2), inset 0 0 0 1px rgba(127,48,217,0.08)" }}
                >
                  <Icon className="h-6 w-6 text-[#7F30D9]" aria-hidden />
                  <h3 className="mt-4 type-card-title">{card.heading}</h3>
                  <p className="mt-2 flex-1 text-[14px] leading-relaxed text-[#55525B]">{card.description}</p>
                  <a href={card.href} className={`${btnClass} mt-6 w-full sm:w-auto`}>
                    {card.button}
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="border-t border-[rgba(127,48,217,0.06)] bg-[#faf8ff] px-4 py-12 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[900px]">
          <h2 className="text-center text-[13px] font-bold uppercase tracking-[0.12em] text-[#8B8894]">
            {content.sourcesFooter.title}
          </h2>
          <ul className="mt-5 space-y-2 text-center text-[13px] leading-relaxed text-[#8B8894]">
            {content.sourcesFooter.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-6 text-center text-[12px] text-[#8B8894]">{content.sourcesFooter.lastReviewed}</p>
          <p className="mt-1 text-center text-[12px] text-[#8B8894]">{content.sourcesFooter.editorial}</p>
        </div>
      </section>

      <Footer />
      <StickyCtaBar />
    </main>
  );
}
