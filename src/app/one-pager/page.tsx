import Link from "next/link";
import OnePagerNavbar from "@/components/OnePagerNavbar";
import PrintTrigger from "@/components/PrintTrigger";
import MarketingHeroBackground from "@/components/MarketingHeroBackground";
import {
  comparisonRows,
  competitiveSummary,
  competitiveSummaryTitle,
  competitors,
  goldenMetricBlocks,
  goldenMetricsTitle,
} from "@/data/market-comparison";

const STATS = [
  { value: "98%", label: "Reliability target", hint: "Business-data accuracy guardrails" },
  { value: "200+", label: "Deployments", hint: "Strategic team track record" },
  { value: "$5k", label: "Per workflow", hint: "Predictable enterprise pricing" },
  { value: "Persistent", label: "Knowledge layer", hint: "RAG-backed memory across tasks" },
] as const;

function GoldenMetricCard({ block, index }: { block: string; index: number }) {
  const [head, ...restJoined] = block.split(": * ");
  const rest = restJoined.join(": * ");
  const n = String(index + 1).padStart(2, "0");

  if (!rest) {
    return (
      <p className="type-card-copy print:text-[11px]">
        {block}
      </p>
    );
  }

  const paragraphs = rest.split(/\n\n/).map((p) => p.trim()).filter(Boolean);

  return (
    <div className="flex gap-4">
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[rgba(127,48,217,0.14)] to-[rgba(54,107,255,0.1)] text-[13px] font-bold tabular-nums tracking-tight text-[var(--odin-purple)] shadow-[inset_0_0_0_1px_rgba(127,48,217,0.12)] print:h-9 print:w-9 print:rounded-lg print:bg-neutral-100 print:text-neutral-800 print:shadow-none"
        aria-hidden
      >
        {n}
      </span>
      <div className="min-w-0 flex-1 space-y-2">
        <h3 className="type-card-title print:text-sm">{head}</h3>
        <div className="space-y-2">
          {paragraphs.map((p) => (
            <p key={p.slice(0, 48)} className="type-card-copy print:text-[11px] print:leading-normal">
              {p}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function OnePagerPage() {
  return (
    <div className="one-pager-root min-h-screen bg-[#fafbff] text-[var(--odin-text)]">
      <OnePagerNavbar />

      {/* Hero — Semrush-style band + depth */}
      <section
        className="relative isolate overflow-hidden pt-2 pb-14 sm:pb-20 lg:pb-24 print:pb-8"
        style={{ background: "linear-gradient(135deg, #ffffff 0%, #f7f3ff 42%, #edf6ff 100%)" }}
      >
        <div className="print:hidden">
          <MarketingHeroBackground />
        </div>

        <div className="relative z-[1] mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-[920px] text-center">
            <div className="badge-pill mb-7 print:mb-5">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--odin-purple)]" aria-hidden />
              Benchmark · Enterprise AI
            </div>

            <h1 className="type-hero mb-6 text-[var(--odin-text-heading)] print:text-[2rem] print:leading-[1.12]">
              Win everywhere{" "}
              <span className="gradient-text">agents execute.</span>
            </h1>

            <p className="mx-auto mb-9 max-w-[34rem] type-section-copy print:mb-6 print:text-base">
              The agentic AI comparison—how Odin stacks up on autonomy, reliability, services, and pricing
              against workflow tools, RPA, and assistive copilots.
            </p>

            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4 print:hidden">
              <a href="#compare" className="btn-primary min-w-[200px]">
                See the comparison matrix
              </a>
              <a href="#metrics" className="btn-secondary min-w-[200px]">
                Explore golden metrics
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip — Semrush “big numbers” */}
      <section className="relative z-[2] -mt-6 px-4 sm:px-6 lg:px-10 print:mt-0 print:px-0">
        <div className="mx-auto max-w-[1280px] rounded-3xl border border-[rgba(127,48,217,0.1)] bg-white/95 px-6 py-10 shadow-[var(--shadow-card)] backdrop-blur-md sm:px-10 lg:px-12 print:rounded-xl print:border-neutral-200 print:py-6 print:shadow-none">
          <p className="section-label mb-8 text-center print:mb-5">Proof points from the benchmark</p>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-4">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={`relative text-center lg:text-left print:break-inside-avoid ${
                  i > 0 ? "lg:border-l lg:border-[rgba(127,48,217,0.1)] lg:pl-8" : ""
                }`}
              >
                <p className="mb-1 text-[clamp(2rem,4.5vw,2.75rem)] font-semibold leading-none tracking-tight text-[var(--odin-text-heading)] print:text-2xl">
                  {s.value}
                </p>
                <p className="mb-1 text-sm font-semibold text-[var(--odin-purple)]">{s.label}</p>
                <p className="mx-auto max-w-[14rem] text-xs leading-relaxed text-[var(--odin-text-muted)] lg:mx-0 print:text-[10px]">
                  {s.hint}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1280px] px-4 pb-20 pt-16 sm:px-6 lg:px-10 lg:pt-20 print:max-w-none print:px-0 print:pb-10 print:pt-8">
        {/* Comparison */}
        <section id="compare" className="mb-20 scroll-mt-24 print:mb-12">
          <div className="mb-10 flex flex-col gap-4 lg:mb-12 lg:flex-row lg:items-end lg:justify-between print:mb-8">
            <div className="max-w-xl">
              <p className="section-label mb-3">Comparison · 5 lenses</p>
              <h2 className="type-section-title text-[var(--odin-text-heading)] print:!text-2xl">
                The matrix teams use to pick an agentic platform.
              </h2>
            </div>
            <p className="max-w-md text-base font-medium leading-relaxed text-[var(--odin-text-muted)] print:text-sm">
              Same categories as your workbook—Odin highlighted so executives scan the story in seconds.
            </p>
          </div>

          <div className="hidden overflow-hidden rounded-[28px] border border-[rgba(127,48,217,0.12)] bg-white shadow-[var(--shadow-card)] md:block print:block print:rounded-2xl print:shadow-none">
            <div className="flex items-center justify-between gap-4 border-b border-[rgba(127,48,217,0.08)] bg-gradient-to-r from-[var(--bg-lavender)] via-white to-[var(--bg-blue)] px-6 py-4 print:px-4 print:py-3">
              <p className="text-sm font-semibold text-[var(--odin-text-heading)]">Feature comparison</p>
              <p className="hidden text-xs font-medium text-[var(--odin-text-muted)] sm:block print:hidden">
                Odin column = strategic positioning
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm lg:text-[15px]">
                <thead>
                  <tr className="border-b border-[rgba(127,48,217,0.08)] bg-[#faf8ff]">
                    <th
                      scope="col"
                      className="w-[17%] whitespace-nowrap px-5 py-4 text-xs font-bold uppercase tracking-wider text-[var(--odin-text-muted)] print:w-[14%] print:px-3 print:py-2.5 print:text-[10px]"
                    >
                      Capability
                    </th>
                    {competitors.map((name) => (
                      <th
                        key={name}
                        scope="col"
                        className={`px-5 py-4 text-left print:px-3 print:py-2.5 print:text-xs ${
                          name === "Odin AI"
                            ? "border-x-2 border-[rgba(127,48,217,0.25)] bg-[rgba(127,48,217,0.07)] text-[var(--odin-purple)]"
                            : "font-semibold text-[var(--odin-text-heading)]"
                        }`}
                      >
                        {name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, ri) => (
                    <tr
                      key={row.feature}
                      className={`border-b border-[rgba(127,48,217,0.06)] last:border-b-0 print:break-inside-avoid ${
                        ri % 2 === 1 ? "bg-[rgba(247,243,255,0.35)] print:bg-white" : ""
                      }`}
                    >
                      <th
                        scope="row"
                        className="align-top px-5 py-5 font-semibold leading-snug text-[var(--odin-text-heading)] print:px-3 print:py-3 print:text-xs"
                      >
                        {row.feature}
                      </th>
                      {competitors.map((c) => (
                        <td
                          key={c}
                          className={`align-top px-5 py-5 leading-relaxed text-[var(--odin-text-muted)] print:px-3 print:py-3 print:text-[11px] print:leading-normal ${
                            c === "Odin AI"
                              ? "border-x-2 border-[rgba(127,48,217,0.2)] bg-[rgba(127,48,217,0.04)] font-medium text-[var(--odin-text)] print:bg-[#faf8ff]"
                              : ""
                          }`}
                        >
                          {row.cells[c]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-col gap-5 md:hidden print:hidden">
            {comparisonRows.map((row) => (
              <div
                key={row.feature}
                className="overflow-hidden rounded-[28px] border border-[rgba(127,48,217,0.12)] bg-white shadow-[var(--shadow-card-sm)]"
              >
                <div className="border-b border-[rgba(127,48,217,0.08)] bg-gradient-to-r from-[var(--bg-lavender)] to-white px-5 py-4">
                  <h3 className="type-card-title">{row.feature}</h3>
                </div>
                <div className="divide-y divide-[rgba(127,48,217,0.07)]">
                  {competitors.map((c) => (
                    <div
                      key={c}
                      className={`px-5 py-4 ${c === "Odin AI" ? "bg-[rgba(127,48,217,0.05)]" : ""}`}
                    >
                      <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[var(--odin-purple)]">
                        {c}
                      </p>
                      <p className="type-card-copy">{row.cells[c]}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Golden metrics — dark band + cards (Semrush section contrast) */}
        <section id="metrics" className="mb-20 scroll-mt-24 print:mb-14">
          <div className="relative overflow-hidden rounded-[32px] bg-dark-gradient px-6 py-12 text-white shadow-[0_40px_100px_-48px_rgba(8,13,30,0.85)] sm:px-10 sm:py-14 lg:px-14 lg:py-16 print:rounded-2xl print:bg-white print:text-[var(--odin-text)] print:shadow-none">
            <div className="pointer-events-none absolute inset-0 opacity-90 print:hidden">
              <div
                className="absolute left-[15%] top-0 h-[320px] w-[70%]"
                style={{
                  background:
                    "radial-gradient(ellipse at top, rgba(127,48,217,0.35) 0%, transparent 58%)",
                }}
              />
              <div
                className="absolute bottom-0 right-0 h-[240px] w-[45%]"
                style={{
                  background:
                    "radial-gradient(ellipse at bottom right, rgba(54,107,255,0.22) 0%, transparent 62%)",
                }}
              />
            </div>

            <div className="relative z-[1] mx-auto max-w-[720px] text-center">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#c4b5ff] print:text-[var(--odin-purple)]">
                Evaluation toolkit
              </p>
              <h2 className="type-section-title mb-5 text-white print:!text-2xl print:text-[var(--odin-text-heading)]">
                {goldenMetricsTitle}
              </h2>
              <p className="text-base font-medium leading-relaxed text-white/75 print:text-[var(--odin-text-muted)] print:text-sm">
                Prompt-level narratives from the same benchmark—how to judge autonomy, memory, HITL load,
                and reasoning depth before you buy.
              </p>
            </div>
          </div>

          <ul className="relative z-[1] mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:gap-8 print:mt-8 print:grid-cols-2">
            {goldenMetricBlocks.map((block, i) => (
              <li
                key={block.slice(0, 48)}
                className="break-inside-avoid rounded-[26px] border border-[rgba(127,48,217,0.1)] bg-white p-6 shadow-[var(--shadow-card-sm)] lg:p-7 print:rounded-xl print:p-4 print:shadow-none"
              >
                <GoldenMetricCard block={block} index={i} />
              </li>
            ))}
          </ul>
        </section>

        {/* Summary — editorial cards */}
        <section id="summary" className="mb-16 scroll-mt-24 print:mb-10">
          <div className="mb-10 text-center lg:mb-12 print:mb-8 print:text-left">
            <p className="section-label mb-3 print:text-left">Executive takeaway</p>
            <h2 className="type-section-title mx-auto max-w-[36rem] text-[var(--odin-text-heading)] print:!mx-0 print:!text-2xl">
              {competitiveSummaryTitle}
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
            {competitiveSummary.map((line) => (
              <article
                key={line.slice(0, 48)}
                className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-[rgba(127,48,217,0.1)] bg-gradient-to-b from-white to-[var(--bg-card)] p-6 shadow-[var(--shadow-card-sm)] transition-shadow duration-300 hover:shadow-[var(--shadow-card)] print:break-inside-avoid print:rounded-xl print:p-4 print:shadow-none"
              >
                <div
                  className="mb-4 h-1 w-12 rounded-full bg-gradient-to-r from-[var(--odin-blue)] to-[var(--odin-purple)] print:mb-3"
                  aria-hidden
                />
                <p className="type-card-copy flex-1 text-[15px] leading-relaxed print:text-[11px] print:leading-normal">
                  {line}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Closing CTA strip */}
        <section
          className="relative overflow-hidden rounded-[32px] px-6 py-12 text-center sm:py-14 print:rounded-2xl print:py-8"
          style={{
            background: "linear-gradient(160deg, #ffffff 0%, #f5f0ff 42%, #eef5ff 100%)",
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-70 print:hidden"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(127,48,217,0.14) 0%, transparent 62%)",
            }}
          />
          <div className="relative z-[1] mx-auto max-w-[560px]">
            <h3 className="type-product-title mb-4 text-[var(--odin-text-heading)] print:!text-xl">
              Share the story inside your org.
            </h3>
            <p className="mb-6 text-base font-medium text-[var(--odin-text-muted)] print:mb-4 print:text-sm">
              Print or save as PDF from the header anytime—built for crisp decks and board-read packets.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row print:hidden">
              <PrintTrigger className="btn-primary">Print / Save PDF</PrintTrigger>
              <Link href="/" className="btn-secondary">
                Back to odin.ai
              </Link>
            </div>
          </div>
        </section>

        <footer className="mt-12 border-t border-[rgba(127,48,217,0.1)] pt-8 print:mt-8 print:pt-5">
          <p className="text-center text-xs text-[var(--odin-text-muted)] print:text-[10px]">
            ODIN AI · Market comparison ·{" "}
            <span className="whitespace-nowrap">odin.ai</span>
          </p>
        </footer>
      </main>
    </div>
  );
}
