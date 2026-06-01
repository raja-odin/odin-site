"use client";

import { faqNew2Content } from "@/data/faq-new-2";

export default function SelectionMatrixSection() {
  const { selectionMatrix } = faqNew2Content;

  return (
    <section id="faq-selection-matrix" className="scroll-mt-28 mt-16">
      <h3 className="text-center type-section-title text-[#171A1F]">{selectionMatrix.title}</h3>
      <p className="mx-auto mt-4 max-w-2xl text-center type-section-copy">{selectionMatrix.description}</p>
      <div className="mt-8 overflow-hidden rounded-[24px] border border-[rgba(127,48,217,0.12)] bg-white shadow-[var(--shadow-card-sm)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse border-0 text-left text-sm lg:text-[15px]">
            <caption className="sr-only">
              Automation tier selection matrix comparing Tier 1 Focused, Tier 2 Strategic, and Tier 3 Bespoke
              processes
            </caption>
            <thead>
              <tr className="border-b border-[rgba(127,48,217,0.1)] bg-[#faf8ff]">
                {selectionMatrix.headers.map((header, i) => (
                  <th
                    key={header || "metric"}
                    scope="col"
                    className={`border-0 px-4 py-3 align-middle text-[11px] font-bold uppercase tracking-[0.12em] lg:px-5 ${
                      i === 0 ? "text-[#55525B]" : "text-[#7F30D9]"
                    }`}
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {selectionMatrix.rows.map((row, i) => (
                <tr
                  key={row.label}
                  className={
                    i < selectionMatrix.rows.length - 1
                      ? "border-b border-[rgba(127,48,217,0.08)]"
                      : undefined
                  }
                >
                  <th
                    scope="row"
                    className="border-0 px-4 py-3 align-middle font-semibold text-[#171A1F] lg:px-5"
                  >
                    {row.label}
                  </th>
                  {row.values.map((value, vi) => (
                    <td key={`${row.label}-${vi}`} className="border-0 px-4 py-3 align-middle text-[#55525B] lg:px-5">
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
