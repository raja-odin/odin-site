"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ProcessMatrixRow } from "@/data/faq";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

type AutomationCategorizationMatrixProps = {
  headers: string[];
  rows: ProcessMatrixRow[];
};

export default function AutomationCategorizationMatrix({
  headers,
  rows,
}: AutomationCategorizationMatrixProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease }}
      className="overflow-hidden rounded-[24px] bg-white"
      style={{
        boxShadow:
          "0 12px 36px -28px rgba(23,26,31,0.28), inset 0 0 0 1px rgba(127,48,217,0.08)",
      }}
    >
      <div className="hidden overflow-x-auto md:block">
        <table
          className="w-full min-w-[720px] border-collapse text-left text-sm lg:text-[15px]"
          aria-labelledby="automation-matrix-caption"
        >
          <caption id="automation-matrix-caption" className="sr-only">
            Automation categorization matrix comparing Focused, Strategic, and Bespoke business
            processes.
          </caption>
          <thead>
            <tr className="border-b border-[rgba(127,48,217,0.1)] bg-[#faf8ff]">
              {headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="px-5 py-4 text-[11px] font-bold uppercase tracking-[0.12em] text-[#7F30D9] lg:px-6 lg:py-5"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={row.category}
                className={
                  i < rows.length - 1 ? "border-b border-[rgba(127,48,217,0.08)]" : undefined
                }
              >
                <td className="px-5 py-5 font-semibold text-[#171A1F] lg:px-6">{row.category}</td>
                <td className="px-5 py-5 lg:px-6">
                  <span
                    className="inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#7F30D9]"
                    style={{
                      background: "rgba(127,48,217,0.08)",
                      boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.14)",
                    }}
                  >
                    {row.complexityShort}
                  </span>
                </td>
                <td className="px-5 py-5 text-[#55525B] lg:px-6">{row.logicType}</td>
                <td className="px-5 py-5 text-[#55525B] lg:px-6">
                  <strong className="font-semibold text-[#171A1F]">{row.valueLabel}:</strong>{" "}
                  {row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-4 p-4 md:hidden">
        {rows.map((row) => (
          <article
            key={row.category}
            className="rounded-2xl bg-[#faf8ff] p-5"
            style={{ boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.08)" }}
          >
            <h3 className="mb-3 font-semibold text-[#171A1F]">{row.category}</h3>
            <dl className="space-y-3 text-[14px]">
              <div className="flex items-center gap-2">
                <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#8B8894]">
                  Complexity
                </dt>
                <dd>
                  <span
                    className="inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#7F30D9]"
                    style={{
                      background: "rgba(127,48,217,0.08)",
                      boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.14)",
                    }}
                  >
                    {row.complexityShort}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="mb-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#8B8894]">
                  Logic Engine
                </dt>
                <dd className="text-[#55525B]">{row.logicType}</dd>
              </div>
              <div>
                <dt className="mb-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#8B8894]">
                  Value
                </dt>
                <dd className="text-[#55525B]">
                  <strong className="font-semibold text-[#171A1F]">{row.valueLabel}:</strong>{" "}
                  {row.value}
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </motion.div>
  );
}
