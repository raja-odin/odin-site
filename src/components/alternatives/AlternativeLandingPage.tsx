"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MarketingHeroBackground from "@/components/MarketingHeroBackground";
import SectionCurve from "@/components/SectionCurve";
import type { AlternativePageContent } from "@/data/alternatives/types";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

function SectionIntro({
  label,
  title,
  description,
  titleId,
}: {
  label: string;
  title: string;
  description?: string;
  titleId?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="mx-auto max-w-3xl text-center">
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

function HeroTitle({
  title,
  titleHighlight,
}: {
  title: string;
  titleHighlight: string;
}) {
  return (
    <h1 className="mx-auto max-w-3xl text-center">
      <span className="block text-[clamp(1.25rem,2.6vw,1.75rem)] font-semibold leading-[1.25] tracking-[-0.02em] text-[#55525B]">
        {title}
      </span>
      <span className="mt-3 block text-[clamp(2rem,5.2vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.035em]">
        <span className="gradient-text">{titleHighlight}</span>
      </span>
    </h1>
  );
}

function ComparisonCard({
  card,
  variant,
  logoSrc,
  logoAlt,
}: {
  card: AlternativePageContent["comparison"]["competitor"];
  variant: "competitor" | "odin";
  logoSrc?: string;
  logoAlt?: string;
}) {
  const isOdin = variant === "odin";
  const odinCard = isOdin ? (card as AlternativePageContent["comparison"]["odin"]) : null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease }}
      className={`relative flex h-full flex-col overflow-hidden rounded-[28px] p-6 sm:p-8 lg:p-9 ${
        isOdin
          ? "ring-2 ring-[#7F30D9]/35 shadow-[0_24px_60px_-24px_rgba(127,48,217,0.4)]"
          : ""
      }`}
      style={{
        background: isOdin
          ? "linear-gradient(160deg, #ebe3ff 0%, #f8f4ff 48%, #ffffff 100%)"
          : "#ffffff",
        boxShadow: isOdin
          ? undefined
          : "0 18px 50px -36px rgba(23,26,31,0.22), inset 0 0 0 1px rgba(15,23,42,0.08)",
      }}
    >
      {isOdin && (
        <span
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#366BFF] via-[#7F30D9] to-[#DF6797]"
          aria-hidden
        />
      )}

      {odinCard?.badge && (
        <span className="mb-4 inline-flex w-fit items-center rounded-full bg-gradient-to-r from-[#366BFF] to-[#7F30D9] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
          {odinCard.badge}
        </span>
      )}

      {logoSrc && (
        <div className="mb-5 flex min-h-[32px] items-center">
          <Image
            src={logoSrc}
            alt={logoAlt ?? ""}
            width={280}
            height={48}
            className="h-7 w-auto max-w-[85%] object-contain object-left"
          />
        </div>
      )}

      <h3 className={`type-card-title mb-4 ${isOdin ? "text-[#5B21B6]" : "text-[#171A1F]"}`}>
        {card.title}
      </h3>

      <div className="flex-1 space-y-4">
        <div>
          <p className="section-label mb-2">The Reality</p>
          <p className="type-card-copy text-[15px] leading-relaxed">{card.reality}</p>
        </div>
        <div>
          <p className="section-label mb-2">{isOdin ? "The Advantage" : "The Friction"}</p>
          <p className="type-card-copy text-[15px] leading-relaxed">{card.friction}</p>
        </div>
      </div>

      <div
        className={`mt-8 rounded-2xl p-5 ${
          isOdin ? "bg-white/80 ring-1 ring-[#7F30D9]/15" : "bg-[#f8fafc] ring-1 ring-[rgba(15,23,42,0.06)]"
        }`}
      >
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#55525B]">
          {card.tcoLabel}
        </p>
        <p
          className={`mt-1 text-[clamp(2rem,4vw,2.75rem)] font-bold tracking-tight ${
            isOdin ? "gradient-text" : "text-[#171A1F]"
          }`}
        >
          {card.tcoValue}
        </p>
        {card.tcoNote && (
          <p className="mt-1 text-[13px] font-medium text-[#55525B]">{card.tcoNote}</p>
        )}
        {odinCard?.successNote && (
          <p className="mt-3 inline-flex items-center gap-2 text-[13px] font-semibold text-[#5B21B6]">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
            {odinCard.successNote}
          </p>
        )}
      </div>
    </motion.article>
  );
}

type AlternativeLandingPageProps = {
  content: AlternativePageContent;
  competitorLogo?: { src: string; alt: string };
};

export default function AlternativeLandingPage({
  content,
  competitorLogo,
}: AlternativeLandingPageProps) {
  const ctaRef = useRef<HTMLDivElement>(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: "-80px" });

  return (
    <main className="min-h-screen bg-[#fafbff]">
      <Navbar />

      {/* Hero — accelerator-style headline + pricing emphasis */}
      <section
        className="relative isolate grid min-h-[calc(100svh-4rem)] place-items-center overflow-hidden pt-16"
        style={{ background: "linear-gradient(135deg, #ffffff 0%, #f7f3ff 45%, #edf6ff 100%)" }}
      >
        <MarketingHeroBackground />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <motion.div {...fade(0)}>
              <div className="badge-pill mb-6">
                <span>{content.hero.badge}</span>
              </div>
            </motion.div>

            <motion.div {...fade(0.08)}>
              <HeroTitle title={content.hero.title} titleHighlight={content.hero.titleHighlight} />
            </motion.div>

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
              <a href="#compare" className="btn-secondary min-w-[200px]">
                See the comparison
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      <SectionCurve from="#edf6ff" to="#ffffff" variant="sweep-right" />

      {/* Comparison */}
      <section
        id="compare"
        className="scroll-mt-24 px-4 py-[100px] sm:px-6 lg:px-10 lg:py-[120px]"
        style={{ background: "#ffffff" }}
      >
        <div className="mx-auto w-full max-w-[1280px]">
          <div className="mb-14 lg:mb-16">
            <SectionIntro
              label={content.comparison.label}
              titleId="compare-heading"
              title={content.comparison.title}
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
            <ComparisonCard
              variant="competitor"
              card={content.comparison.competitor}
              logoSrc={competitorLogo?.src}
              logoAlt={competitorLogo?.alt}
            />
            <ComparisonCard variant="odin" card={content.comparison.odin} />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease }}
            className="mt-12 flex justify-center"
          >
            <a href={content.comparison.secondaryCtaHref} className="btn-primary group min-w-[240px]">
              <span>{content.comparison.secondaryCta}</span>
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
        </div>
      </section>

      <SectionCurve from="#ffffff" to="#fafbff" variant="sweep-left" />

      {/* Proof */}
      <section className="relative px-4 py-[100px] sm:px-6 lg:px-10 lg:py-[120px]" style={{ background: "#fafbff" }}>
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(127,48,217,0.08) 0%, transparent 55%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto w-full max-w-[1280px]">
          <div className="mb-14 lg:mb-16">
            <SectionIntro
              label={content.proof.label}
              title={content.proof.title}
              description={content.proof.description}
            />
          </div>

          <ul className="mb-12 grid gap-5 sm:grid-cols-3">
            {content.proof.stats.map((stat, i) => (
              <motion.li
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: i * 0.08, ease }}
                className="rounded-[26px] bg-white p-8 text-center"
                style={{
                  boxShadow:
                    "0 10px 28px -28px rgba(23,26,31,0.28), inset 0 0 0 1px rgba(127,48,217,0.08)",
                }}
              >
                <p className="text-[clamp(2.5rem,5vw,3.25rem)] font-bold tracking-tight gradient-text">
                  {stat.value}
                </p>
                <p className="mt-2 text-[15px] font-semibold text-[#55525B]">{stat.label}</p>
              </motion.li>
            ))}
          </ul>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {content.proof.bullets.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.06, ease }}
                className="flex items-start gap-3 rounded-2xl bg-white p-5"
                style={{
                  boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.08)",
                }}
              >
                <svg
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#7F30D9]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-[14px] font-semibold leading-snug text-[#171A1F]">{item}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <SectionCurve from="#fafbff" to="#ffffff" variant="ribbon" />

      {/* Final CTA */}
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
          <h2 className="type-section-title text-[#171A1F]">
            {content.cta.title}
            <span className="gradient-text">{content.cta.titleHighlight}</span>
          </h2>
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
