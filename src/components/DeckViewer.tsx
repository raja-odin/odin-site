"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Logo from "@/components/Logo";
import {
  DeckAwsLayerIcon,
  DeckCapabilityIcon,
  DeckCaseStudyWatermark,
  DeckCoverMotif,
  DeckGtmIcon,
  DeckNextStepIcon,
  DeckOemStepIcon,
  DeckPillarIcon,
  DeckPositioningBulletIcon,
  DeckPositioningHeaderIcon,
  DeckProofMetricIcon,
  DeckWhyAwsIcon,
} from "@/components/deck/DeckDecor";
import {
  DECK_FOOTER,
  OEM_AWS_DECK_SLIDES,
  type DeckSlide,
} from "@/data/oem-aws-partner-deck";

const TOTAL = OEM_AWS_DECK_SLIDES.length;

function DeckChrome({ children }: { children: React.ReactNode }) {
  return (
    <div className="deck-root relative flex min-h-[100dvh] flex-1 flex-col overflow-x-hidden bg-[#fafbff] text-[var(--odin-text)]">
      <div className="pointer-events-none fixed inset-0">
        <div
          className="absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full opacity-45"
          style={{
            background: "radial-gradient(ellipse, rgba(127,48,217,0.09) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 right-[-20%] h-[360px] w-[560px] rounded-full opacity-35"
          style={{
            background: "radial-gradient(ellipse, rgba(54,107,255,0.08) 0%, transparent 72%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage: `linear-gradient(rgba(127,48,217,0.06) 1px, transparent 1px),
              linear-gradient(90deg, rgba(127,48,217,0.06) 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        />
      </div>
      <header className="relative z-20 border-b border-[rgba(127,48,217,0.08)] bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Odin AI home">
            <Logo className="h-6 w-auto sm:h-7" priority />
          </Link>
          <span className="hidden text-xs font-semibold tracking-wide text-[var(--odin-text-muted)] sm:inline">
            OEM Partner Deck
          </span>
        </div>
      </header>
      {children}
    </div>
  );
}

function DeckLineFooter({ className = "" }: { className?: string }) {
  return (
    <p
      className={`border-t border-[rgba(127,48,217,0.1)] pt-3 text-center text-[11px] font-medium leading-snug text-[var(--odin-text-muted)] sm:text-xs ${className}`}
    >
      {DECK_FOOTER}
    </p>
  );
}

function renderSlide(slide: DeckSlide) {
  switch (slide.kind) {
    case "cover":
      return (
        <div className="flex h-full flex-col justify-center text-center">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--odin-purple)] sm:text-xs">
            {slide.eyebrow}
          </p>
          <DeckCoverMotif />
          <h1 className="mx-auto max-w-4xl text-balance text-3xl font-semibold tracking-[-0.03em] text-[var(--odin-text-heading)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
            {slide.titleLine1}
            <br />
            <span className="gradient-text">{slide.titleLine2}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base font-medium leading-relaxed text-[var(--odin-text-muted)] sm:text-lg">
            {slide.subtitle}
          </p>
          <p className="mt-10 text-sm font-semibold text-[var(--odin-text)]">{slide.preparedFor}</p>
          <DeckLineFooter className="mt-10" />
        </div>
      );

    case "exec-summary":
      return (
        <div className="flex h-full flex-col">
          <div className="mb-6 shrink-0">
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--odin-text-heading)] sm:text-3xl">
              {slide.title}
            </h2>
            <p className="mt-2 max-w-3xl text-sm font-medium text-[var(--odin-text-muted)] sm:text-base">{slide.subtitle}</p>
          </div>
          <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-3 lg:gap-5">
            {slide.pillars.map((p) => (
              <div
                key={p.title}
                className="flex flex-col rounded-2xl border border-[rgba(127,48,217,0.12)] bg-white/90 p-5 shadow-[var(--shadow-card-sm)]"
              >
                <div className="flex items-start gap-3">
                  <DeckPillarIcon title={p.title} />
                  <h3 className="text-base font-semibold leading-snug text-[var(--odin-text-heading)]">{p.title}</h3>
                </div>
                <ul className="mt-4 list-none space-y-3 text-sm font-medium leading-relaxed text-[var(--odin-text-muted)]">
                  {p.bullets.map((b) => (
                    <li key={b} className="relative pl-4 before:absolute before:left-0 before:top-[0.55em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-[var(--odin-purple)]">
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-4 rounded-xl border border-amber-200/80 bg-amber-50/90 px-4 py-3 text-xs font-medium leading-relaxed text-amber-950 sm:text-sm">
            {slide.draftNote}
          </p>
          <DeckLineFooter className="mt-6" />
          <p className="mt-2 text-center text-[11px] font-medium text-[var(--odin-text-muted)] sm:text-xs">{slide.source}</p>
        </div>
      );

    case "oem-model":
      return (
        <div className="flex h-full flex-col">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--odin-text-heading)] sm:text-3xl">{slide.title}</h2>
            <p className="mt-2 text-sm font-medium text-[var(--odin-text-muted)] sm:text-base">{slide.subtitle}</p>
          </div>
          <div className="grid flex-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {slide.steps.map((s, i) => (
              <div key={s.step} className="relative flex min-h-0 flex-col">
                {i < slide.steps.length - 1 ? (
                  <span
                    className="absolute right-[-10px] top-1/2 z-10 hidden -translate-y-1/2 text-lg font-bold text-[var(--odin-blue)] sm:block"
                    aria-hidden
                  >
                    →
                  </span>
                ) : null}
                <div className="flex h-full flex-col rounded-2xl border border-[rgba(127,48,217,0.12)] bg-white p-5 shadow-[var(--shadow-card-sm)]">
                  <div className="flex items-center gap-2">
                    <DeckOemStepIcon step={s.step} />
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[rgba(127,48,217,0.14)] to-[rgba(54,107,255,0.1)] text-sm font-bold text-[var(--odin-purple)]">
                      {s.step}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[var(--odin-text-heading)]">{s.title}</h3>
                  <p className="mt-2 flex-1 text-sm font-medium leading-relaxed text-[var(--odin-text-muted)]">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 rounded-2xl border border-[rgba(54,107,255,0.15)] bg-[var(--bg-blue)]/50 px-5 py-4 text-sm font-medium leading-relaxed text-[var(--odin-text)]">
            {slide.result}
          </p>
          <DeckLineFooter className="mt-6" />
        </div>
      );

    case "capability-map":
      return (
        <div className="flex h-full flex-col">
          <div className="mb-5">
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--odin-text-heading)] sm:text-3xl">{slide.title}</h2>
            <p className="mt-2 text-sm font-medium text-[var(--odin-text-muted)] sm:text-base">{slide.subtitle}</p>
          </div>
          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {slide.items.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[rgba(127,48,217,0.1)] bg-white/95 p-4 shadow-[0_14px_40px_-28px_rgba(127,48,217,0.25)]"
              >
                <div className="flex items-start gap-3">
                  <DeckCapabilityIcon title={item.title} />
                  <h3 className="text-[15px] font-semibold text-[var(--odin-text-heading)]">{item.title}</h3>
                </div>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[var(--odin-text-muted)]">{item.body}</p>
              </div>
            ))}
          </div>
          <DeckLineFooter className="mt-6" />
        </div>
      );

    case "gtm-flow":
      return (
        <div className="flex h-full flex-col">
          <div className="mb-5">
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--odin-text-heading)] sm:text-3xl">{slide.title}</h2>
            <p className="mt-2 text-sm font-medium text-[var(--odin-text-muted)] sm:text-base">{slide.subtitle}</p>
          </div>
          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {slide.steps.map((s, i) => (
              <div key={s.title} className="relative flex min-h-0 flex-col">
                {i < slide.steps.length - 1 ? (
                  <span className="absolute right-[-6px] top-8 z-10 hidden text-lg font-bold text-[var(--odin-blue)] lg:block" aria-hidden>
                    →
                  </span>
                ) : null}
                <div className="flex h-full flex-col rounded-2xl border border-[rgba(127,48,217,0.12)] bg-white p-4 shadow-[var(--shadow-card-sm)]">
                  <div className="flex items-center gap-2">
                    <DeckGtmIcon title={s.title} />
                    <h3 className="text-base font-semibold text-[var(--odin-purple)]">{s.title}</h3>
                  </div>
                  <p className="mt-2 flex-1 text-sm font-medium leading-relaxed text-[var(--odin-text-muted)]">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-sm font-medium leading-relaxed text-[var(--odin-text)]">{slide.closing}</p>
          <DeckLineFooter className="mt-6" />
        </div>
      );

    case "positioning":
      return (
        <div className="flex h-full flex-col">
          <div className="mb-5">
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--odin-text-heading)] sm:text-3xl">{slide.title}</h2>
            <p className="mt-2 text-sm font-medium text-[var(--odin-text-muted)] sm:text-base">{slide.subtitle}</p>
          </div>
          <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border border-[rgba(127,48,217,0.12)] bg-white p-5 shadow-[var(--shadow-card-sm)]">
              <DeckPositioningHeaderIcon variant="promise" />
              <h3 className="text-sm font-bold uppercase tracking-wide text-[var(--odin-purple)]">{slide.promiseTitle}</h3>
              <ul className="mt-4 space-y-2.5 text-sm font-medium leading-relaxed text-[var(--odin-text-muted)]">
                {slide.promises.map((line) => (
                  <li key={line} className="flex gap-2.5">
                    <DeckPositioningBulletIcon variant="promise" text={line} />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-[rgba(127,48,217,0.12)] bg-[var(--bg-lavender)]/40 p-5 shadow-[inset_0_0_0_1px_rgba(127,48,217,0.06)]">
              <DeckPositioningHeaderIcon variant="categories" />
              <h3 className="text-sm font-bold uppercase tracking-wide text-[var(--odin-purple)]">{slide.categoriesTitle}</h3>
              <ul className="mt-4 space-y-2 text-sm font-semibold text-[var(--odin-text-heading)]">
                {slide.categories.map((c) => (
                  <li key={c} className="flex items-center gap-2.5 rounded-lg bg-white/80 px-3 py-2">
                    <DeckPositioningBulletIcon variant="category" text={c} />
                    <span className="min-w-0 flex-1 leading-snug">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-[rgba(54,107,255,0.15)] bg-[var(--bg-blue)]/35 p-5">
              <DeckPositioningHeaderIcon variant="why" />
              <h3 className="text-sm font-bold uppercase tracking-wide text-[var(--odin-blue)]">{slide.whyTitle}</h3>
              <ul className="mt-4 list-none space-y-2.5 text-sm font-medium leading-relaxed text-[var(--odin-text-muted)]">
                {slide.whyPoints.map((w) => (
                  <li key={w} className="flex gap-2.5">
                    <DeckPositioningBulletIcon variant="why" text={w} />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <DeckLineFooter className="mt-6" />
        </div>
      );

    case "aws-architecture":
      return (
        <div className="flex h-full flex-col">
          <div className="mb-5">
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--odin-text-heading)] sm:text-3xl">{slide.title}</h2>
            <p className="mt-2 text-sm font-medium text-[var(--odin-text-muted)] sm:text-base">{slide.subtitle}</p>
          </div>
          <div className="flex flex-1 flex-col gap-2.5">
            {slide.layers.map((layer, i) => (
              <div
                key={layer.title}
                className="flex flex-1 flex-col justify-center rounded-2xl border px-5 py-4 sm:flex-row sm:items-center sm:gap-5"
                style={{
                  borderColor: "rgba(127,48,217,0.12)",
                  background:
                    i === 0
                      ? "linear-gradient(90deg, rgba(127,48,217,0.06), transparent)"
                      : i === slide.layers.length - 1
                        ? "linear-gradient(90deg, rgba(54,107,255,0.08), rgba(127,48,217,0.04))"
                        : "rgba(255,255,255,0.92)",
                }}
              >
                <div className="flex shrink-0 items-center gap-3 sm:w-[248px]">
                  <DeckAwsLayerIcon index={i} />
                  <h3 className="text-[15px] font-semibold text-[var(--odin-text-heading)]">{layer.title}</h3>
                </div>
                <p className="mt-1 text-sm font-medium leading-relaxed text-[var(--odin-text-muted)] sm:mt-0 sm:flex-1">{layer.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 rounded-xl border border-[rgba(127,48,217,0.15)] bg-white px-4 py-3 text-sm font-semibold leading-snug text-[var(--odin-text-heading)]">
            {slide.takeaway}
          </p>
          <DeckLineFooter className="mt-6" />
        </div>
      );

    case "proof-portfolio":
      return (
        <div className="flex h-full flex-col">
          <div className="mb-5">
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--odin-text-heading)] sm:text-3xl">{slide.title}</h2>
            <p className="mt-2 text-sm font-medium text-[var(--odin-text-muted)] sm:text-base">{slide.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {slide.metrics.map((m, mi) => (
              <div
                key={m.label}
                className="rounded-2xl border border-[rgba(127,48,217,0.12)] bg-white p-5 text-center shadow-[var(--shadow-card-sm)]"
              >
                <DeckProofMetricIcon index={mi} />
                <p className="text-3xl font-bold tabular-nums tracking-tight text-[var(--odin-purple)] sm:text-4xl">{m.value}</p>
                <p className="mt-2 text-xs font-medium leading-snug text-[var(--odin-text-muted)] sm:text-sm">{m.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-col items-center rounded-2xl border border-[rgba(127,48,217,0.1)] bg-white/90 px-4 py-5">
            <p className="text-center">
              <span className="text-4xl font-bold tabular-nums text-[var(--odin-blue)]">{slide.launchCount}</span>
              <span className="ml-2 text-sm font-semibold text-[var(--odin-text-muted)]">{slide.launchLabel}</span>
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {slide.customers.map((name) => (
                <span
                  key={name}
                  className="rounded-full border border-[rgba(127,48,217,0.12)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-semibold text-[var(--odin-text-heading)]"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-4 space-y-1 text-center text-[11px] font-medium text-[var(--odin-text-muted)] sm:text-xs">
            <p>{slide.sourcePrimary}</p>
          </div>
          <DeckLineFooter className="mt-4" />
          <p className="mt-2 text-center text-[11px] font-medium text-[var(--odin-text-muted)] sm:text-xs">{slide.sourceSecondary}</p>
        </div>
      );

    case "case-study":
      return (
        <div className="flex h-full flex-col">
          <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-[var(--odin-text-heading)] sm:text-2xl lg:text-[1.65rem]">
                {slide.title}
              </h2>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[var(--odin-text-muted)]">{slide.vertical}</p>
            </div>
            <span className="rounded-full border border-[rgba(127,48,217,0.2)] bg-[var(--bg-lavender)] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--odin-purple)]">
              {slide.proofPointLabel}
            </span>
          </div>
          <div className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
            <div className="flex flex-col gap-4 lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-[rgba(127,48,217,0.12)] bg-gradient-to-br from-white to-[var(--bg-lavender)]/50 p-5 shadow-[var(--shadow-card-sm)]">
                <DeckCaseStudyWatermark />
                <p className="text-3xl font-bold tabular-nums tracking-tight text-[var(--odin-purple)] sm:text-4xl">{slide.heroValue}</p>
                <p className="mt-1 text-sm font-medium text-[var(--odin-text-muted)]">{slide.heroLabel}</p>
                <p className="mt-4 inline-flex rounded-lg bg-[var(--odin-text)] px-3 py-1.5 font-mono text-xs font-semibold text-white">
                  {slide.flow}
                </p>
              </div>
              <div className="rounded-2xl border border-[rgba(54,107,255,0.12)] bg-white p-4">
                <h3 className="text-xs font-bold uppercase tracking-wide text-[var(--odin-blue)]">{slide.outcomeHeading}</h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[var(--odin-text-muted)]">{slide.outcomeBody}</p>
              </div>
            </div>
            <div className="flex flex-col gap-4 lg:col-span-7">
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                {slide.stats.map((st) => (
                  <div
                    key={`${st.value}-${st.label}`}
                    className="rounded-xl border border-[rgba(127,48,217,0.1)] bg-white/95 px-3 py-3 text-center sm:px-4"
                  >
                    <p className="text-lg font-bold tabular-nums text-[var(--odin-text-heading)] sm:text-xl">{st.value}</p>
                    <p className="mt-1 text-[11px] font-medium leading-snug text-[var(--odin-text-muted)] sm:text-xs">{st.label}</p>
                  </div>
                ))}
              </div>
              <div className="flex-1 rounded-2xl border border-[rgba(127,48,217,0.1)] bg-[var(--bg-card)]/80 p-4">
                <h3 className="text-xs font-bold uppercase tracking-wide text-[var(--odin-purple)]">{slide.capabilitiesHeading}</h3>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {slide.capabilities.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-sm font-medium text-[var(--odin-text)]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--odin-blue)]" aria-hidden />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <DeckLineFooter className="mt-6" />
          {slide.source ? (
            <p className="mt-2 text-center text-[11px] font-medium text-[var(--odin-text-muted)] sm:text-xs">{slide.source}</p>
          ) : null}
        </div>
      );

    case "why-aws":
      return (
        <div className="flex h-full flex-col">
          <div className="mb-5">
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--odin-text-heading)] sm:text-3xl">{slide.title}</h2>
            <p className="mt-2 text-sm font-medium text-[var(--odin-text-muted)] sm:text-base">{slide.subtitle}</p>
          </div>
          <div className="grid flex-1 gap-4 lg:grid-cols-3">
            {slide.sections.map((sec, si) => (
              <div key={sec.title} className="flex flex-col rounded-2xl border border-[rgba(127,48,217,0.12)] bg-white p-5 shadow-[var(--shadow-card-sm)]">
                <div className="flex items-start gap-3">
                  <DeckWhyAwsIcon index={si} />
                  <h3 className="text-base font-semibold text-[var(--odin-text-heading)]">{sec.title}</h3>
                </div>
                <div className="mt-4 space-y-3 text-sm font-medium leading-relaxed text-[var(--odin-text-muted)]">
                  {sec.paragraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 rounded-2xl border border-[rgba(54,107,255,0.18)] bg-[var(--bg-blue)]/40 px-5 py-4 text-sm font-semibold leading-relaxed text-[var(--odin-text-heading)]">
            {slide.suggestedAsk}
          </p>
          <DeckLineFooter className="mt-6" />
          <p className="mt-2 text-center text-[11px] font-medium text-[var(--odin-text-muted)] sm:text-xs">{slide.source}</p>
        </div>
      );

    case "next-steps":
      return (
        <div className="flex h-full flex-col">
          <div className="mb-5">
            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--odin-text-heading)] sm:text-3xl">{slide.title}</h2>
            <p className="mt-2 text-sm font-medium text-[var(--odin-text-muted)] sm:text-base">{slide.subtitle}</p>
          </div>
          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
            {slide.steps.map((s, i) => (
              <div
                key={s.title}
                className="flex gap-4 rounded-2xl border border-[rgba(127,48,217,0.12)] bg-white p-5 shadow-[var(--shadow-card-sm)]"
              >
                <div className="flex shrink-0 flex-col items-center gap-1.5">
                  <DeckNextStepIcon index={i} />
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[rgba(127,48,217,0.14)] to-[rgba(54,107,255,0.1)] text-xs font-bold text-[var(--odin-purple)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[var(--odin-text-heading)]">{s.title}</h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[var(--odin-text-muted)]">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 rounded-2xl border border-[rgba(127,48,217,0.15)] bg-[var(--bg-lavender)]/50 px-5 py-4 text-center text-sm font-semibold leading-relaxed text-[var(--odin-text-heading)]">
            {slide.goal}
          </p>
          <DeckLineFooter className="mt-6" />
        </div>
      );

    default:
      return null;
  }
}

function parseSlideParam(raw: string | null): number {
  if (raw === null || raw === "") return 0;
  const n = parseInt(raw, 10);
  if (Number.isNaN(n)) return 0;
  return Math.max(0, Math.min(TOTAL - 1, n - 1));
}

export default function DeckViewer() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [index, setIndex] = useState(0);
  const slideRaw = searchParams.get("slide");
  const hashMigrated = useRef(false);

  useEffect(() => {
    if (hashMigrated.current) return;
    if (typeof window === "undefined") return;
    const m = /^#(\d+)$/.exec(window.location.hash);
    if (!m || slideRaw !== null) return;
    const n = parseInt(m[1], 10);
    if (Number.isNaN(n) || n < 1 || n > TOTAL) return;
    hashMigrated.current = true;
    router.replace(`${pathname}?slide=${n}`, { scroll: false });
  }, [pathname, router, slideRaw]);

  useEffect(() => {
    const next = parseSlideParam(slideRaw);
    setIndex((prev) => (prev === next ? prev : next));
  }, [slideRaw]);

  const searchParamsString = searchParams.toString();

  const go = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(TOTAL - 1, next));
      setIndex(clamped);
      const params = new URLSearchParams(searchParamsString);
      params.set("slide", String(clamped + 1));
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParamsString],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target;
      if (t instanceof HTMLElement && t.closest("[contenteditable='true']")) return;
      if (t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t instanceof HTMLSelectElement) return;
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        go(index + 1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        go(index - 1);
      } else if (e.key === "Home") {
        e.preventDefault();
        go(0);
      } else if (e.key === "End") {
        e.preventDefault();
        go(TOTAL - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, go]);

  const slide = OEM_AWS_DECK_SLIDES[index];
  const dots = useMemo(() => Array.from({ length: TOTAL }, (_, i) => i), []);

  return (
    <DeckChrome>
      <main
        id="deck-main"
        className="relative z-10 mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col px-4 pb-40 pt-4 sm:px-6 sm:pb-44 sm:pt-5"
        aria-roledescription="carousel"
        aria-label={`Presentation slide ${index + 1} of ${TOTAL}`}
      >
        <div className="flex min-h-0 flex-1 flex-col rounded-[28px] border border-[rgba(127,48,217,0.1)] bg-white/90 shadow-[var(--shadow-card)] backdrop-blur-sm">
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 sm:p-8 lg:p-10">{renderSlide(slide)}</div>
        </div>
      </main>

      <nav
        className="fixed bottom-0 left-0 right-0 z-[100] border-t border-[rgba(127,48,217,0.12)] bg-[#fafbff]/98 px-4 py-4 shadow-[0_-12px_40px_-28px_rgba(127,48,217,0.2)] backdrop-blur-md sm:px-6"
        aria-label="Slide navigation"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center justify-center gap-2 sm:justify-start">
            {dots.map((i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                className={`h-2.5 w-2.5 shrink-0 rounded-full transition-colors ${
                  i === index ? "bg-[var(--odin-purple)]" : "bg-[rgba(127,48,217,0.2)] hover:bg-[rgba(127,48,217,0.45)]"
                }`}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
              />
            ))}
          </div>
          <p className="text-center text-sm font-semibold tabular-nums text-[var(--odin-text-muted)]">
            {index + 1} / {TOTAL}
          </p>
          <div className="flex items-center justify-center gap-3 sm:justify-end">
            <button
              type="button"
              onClick={() => go(index - 1)}
              disabled={index === 0}
              className="inline-flex h-11 min-w-[100px] items-center justify-center rounded-xl border border-[rgba(127,48,217,0.2)] bg-white px-4 text-sm font-semibold text-[var(--odin-text)] shadow-sm transition enabled:hover:border-[var(--odin-purple)] enabled:hover:text-[var(--odin-purple)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              disabled={index === TOTAL - 1}
              className="btn-primary h-11 min-w-[100px] px-5 text-sm disabled:pointer-events-none disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
        <p className="mx-auto mt-3 max-w-6xl text-center text-[11px] text-[var(--odin-text-muted)]">
          Arrow keys, Page Up/Down, or Space. Open a slide directly:{" "}
          <code className="rounded bg-[rgba(127,48,217,0.08)] px-1 py-0.5">?slide=3</code>
        </p>
      </nav>
    </DeckChrome>
  );
}
