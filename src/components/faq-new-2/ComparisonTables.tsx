"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { Check, X } from "lucide-react";
import { faqNew2Content } from "@/data/faq-new-2";

function CellValue({ value }: { value: string }) {
  if (value === "yes")
    return (
      <span className="inline-flex items-center gap-1 font-medium text-emerald-600">
        <Check className="h-4 w-4" aria-hidden /> Yes
      </span>
    );
  if (value === "no")
    return (
      <span className="inline-flex items-center gap-1 text-[#8B8894]">
        <X className="h-4 w-4" aria-hidden /> No
      </span>
    );
  if (value === "limited")
    return <span className="font-medium text-amber-600">Limited</span>;
  if (value === "warning")
    return <span className="font-medium text-amber-600">Limited / risky</span>;
  if (value === "yes-native")
    return (
      <span className="inline-flex items-center gap-1 font-semibold text-emerald-600">
        <Check className="h-4 w-4" aria-hidden /> Yes — Native
      </span>
    );
  if (value === "yes-rag")
    return (
      <span className="inline-flex items-center gap-1 font-semibold text-emerald-600">
        <Check className="h-4 w-4" aria-hidden /> Yes — RAG-secured
      </span>
    );
  return <span>{value}</span>;
}

function ComparisonTableShell({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[rgba(127,48,217,0.12)] bg-white shadow-[var(--shadow-card-sm)]">
      <div className="overflow-x-auto">{children}</div>
    </div>
  );
}

export function ChatgptComparisonTable() {
  const { chatgpt } = faqNew2Content.comparisons;

  return (
    <div className="space-y-4">
      <p className="text-[12px] text-[#8B8894] md:hidden">← Scroll to compare →</p>
      <ComparisonTableShell>
        <table className="w-full min-w-[560px] border-collapse border-0 text-left text-sm lg:text-[15px]">
          <thead>
            <tr className="border-b border-[rgba(127,48,217,0.1)] bg-[#faf8ff]">
              {chatgpt.headers.map((h, i) => (
                <th
                  key={h}
                  scope="col"
                  className={`border-0 px-4 py-3 align-middle text-[11px] font-bold uppercase tracking-[0.12em] lg:px-5 ${
                    i === 2 ? "bg-[#f7f3ff] text-[#7F30D9]" : "text-[#7F30D9]"
                  }`}
                >
                  {i === 2 ? (
                    <span className="inline-flex flex-wrap items-center gap-2">
                      <span>{h}</span>
                      <span className="inline-flex shrink-0 rounded-full bg-[#7F30D9] px-2.5 py-0.5 text-[10px] font-bold normal-case tracking-normal text-white">
                        {chatgpt.odinBadge}
                      </span>
                    </span>
                  ) : (
                    h
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {chatgpt.rows.map((row, i) => (
              <tr
                key={row.capability}
                className={
                  i < chatgpt.rows.length - 1 ? "border-b border-[rgba(127,48,217,0.08)]" : undefined
                }
              >
                <td className="border-0 px-4 py-3 align-middle font-medium text-[#171A1F] lg:px-5">
                  {row.capability}
                </td>
                <td className="border-0 px-4 py-3 align-middle lg:px-5">
                  <CellValue value={row.chatgpt} />
                </td>
                <td className="border-0 bg-[#faf8ff] px-4 py-3 align-middle lg:px-5">
                  <CellValue value={row.odin} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </ComparisonTableShell>
      <p className="text-[14px] leading-relaxed text-[#55525B]">
        {chatgpt.comparisonGuide.prefix}
        <Link
          href={chatgpt.comparisonGuide.href}
          className="font-medium text-[#7F30D9] underline decoration-[#7F30D9]/30 underline-offset-2 transition-colors hover:decoration-[#7F30D9]"
        >
          {chatgpt.comparisonGuide.linkLabel}
        </Link>
      </p>
    </div>
  );
}

export function TcoComparisonTable() {
  const { tco } = faqNew2Content.comparisons;

  return (
    <div className="space-y-4">
      <p className="text-[15px] leading-relaxed text-[#55525B]">{tco.description}</p>
      <p className="text-[12px] text-[#8B8894] md:hidden">← Scroll to compare →</p>
      <ComparisonTableShell>
        <table className="w-full min-w-[720px] border-collapse border-0 text-left text-sm lg:text-[15px]">
          <caption className="sr-only">
            Total cost of ownership comparison for Odin AI, UiPath, and Zapier
          </caption>
          <thead>
            <tr className="border-b border-[rgba(127,48,217,0.1)] bg-[#faf8ff]">
              {tco.headers.map((h) => (
                <th
                  key={h}
                  scope="col"
                  className="border-0 px-5 py-4 align-middle text-[11px] font-bold uppercase tracking-[0.12em] text-[#7F30D9] lg:px-6 lg:py-5"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tco.rows.map((row, i) => (
              <tr
                key={row.platform}
                className={
                  i < tco.rows.length - 1 ? "border-b border-[rgba(127,48,217,0.08)]" : undefined
                }
                style={
                  row.highlight
                    ? {
                        background:
                          "linear-gradient(90deg, rgba(127,48,217,0.06) 0%, rgba(247,243,255,0.5) 100%)",
                      }
                    : undefined
                }
              >
                <td className="border-0 px-5 py-5 align-middle font-semibold text-[#171A1F] lg:px-6 lg:py-5">
                  {row.highlight ? (
                    <span className="inline-flex flex-wrap items-center gap-2">
                      <span>{row.platform}</span>
                      <span className="inline-flex shrink-0 rounded-full bg-[#7F30D9] px-2.5 py-0.5 text-[10px] font-bold normal-case tracking-normal text-white">
                        {tco.odinBadge}
                      </span>
                    </span>
                  ) : (
                    row.platform
                  )}
                </td>
                <td
                  className={`border-0 px-5 py-5 align-middle lg:px-6 lg:py-5 ${
                    row.highlight
                      ? "text-[15px] font-semibold text-[#7F30D9]"
                      : row.warning
                        ? "font-medium text-amber-700"
                        : "text-[#55525B]"
                  }`}
                >
                  {row.cost}
                </td>
                <td className="border-0 px-5 py-5 align-middle text-[#55525B] lg:px-6 lg:py-5">{row.time}</td>
                <td className="border-0 px-5 py-5 align-middle text-[#55525B] lg:px-6 lg:py-5">{row.resources}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </ComparisonTableShell>
      <p className="text-[12px] text-[#8B8894]">{tco.source}</p>
      <div className="rounded-[24px] border border-[rgba(127,48,217,0.12)] bg-[#faf8ff] p-6 shadow-[var(--shadow-card-sm)] sm:p-8">
        <h4 className="font-semibold text-[#171A1F]">{tco.includedHeading}</h4>
        <ul className="mt-4 space-y-3">
          {tco.includedItems.map((item) => (
            <li key={item} className="flex items-start gap-3 text-[14px] text-[#55525B]">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7F30D9]" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
