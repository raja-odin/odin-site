"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  comparisonRows,
  competitors,
  type Competitor,
} from "@/data/competitive-benchmarking";
import MatrixColumnHeader from "./MatrixColumnHeader";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const ODIN: Competitor = "Odin AI";

function featureSlug(feature: string) {
  return feature.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function competitorSlug(name: Competitor) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

/** Splits "Lead label: body copy" without altering stored copy. */
function parseCell(text: string): { lead: string | null; body: string } {
  const idx = text.indexOf(": ");
  if (idx === -1) return { lead: null, body: text };
  return { lead: text.slice(0, idx), body: text.slice(idx + 2) };
}

const columnMeta: Record<
  Competitor,
  {
    swatch: string;
    headerBg: string;
    cellBg: string;
    headerText: string;
    border: string;
  }
> = {
  "Odin AI": {
    swatch: "linear-gradient(135deg, #366BFF, #7F30D9)",
    headerBg: "linear-gradient(180deg, #e8deff 0%, #f0e8ff 45%, #f8f4ff 100%)",
    cellBg: "rgba(127,48,217,0.12)",
    headerText: "#5B21B6",
    border: "rgba(127,48,217,0.45)",
  },
  "Zapier / n8n": {
    swatch: "#FF4A00",
    headerBg: "#ffffff",
    cellBg: "rgba(248,250,252,0.9)",
    headerText: "#171A1F",
    border: "rgba(15,23,42,0.08)",
  },
  "UiPath / Workato": {
    swatch: "#F97316",
    headerBg: "#ffffff",
    cellBg: "rgba(255,251,245,0.85)",
    headerText: "#171A1F",
    border: "rgba(15,23,42,0.08)",
  },
  "Anthropic / Microsoft Copilot": {
    swatch: "#2563EB",
    headerBg: "#ffffff",
    cellBg: "rgba(239,246,255,0.75)",
    headerText: "#171A1F",
    border: "rgba(15,23,42,0.08)",
  },
};

function CellContent({ text, emphasized = false }: { text: string; emphasized?: boolean }) {
  const { lead, body } = parseCell(text);

  if (!lead) {
    return (
      <p className={`break-words ${emphasized ? "text-[14.5px] font-medium leading-relaxed text-[#171A1F]" : "type-card-copy"}`}>
        {body}
      </p>
    );
  }

  return (
    <div className="space-y-1.5">
      <p
        className={
          emphasized
            ? "text-[13px] font-bold leading-snug tracking-tight text-[#5B21B6]"
            : "text-[12.5px] font-bold leading-snug text-[#171A1F]"
        }
      >
        {lead}
      </p>
      <p className={`break-words ${emphasized ? "text-[14px] font-medium leading-relaxed text-[#171A1F]" : "type-card-copy"}`}>
        {body}
      </p>
    </div>
  );
}

function DesktopMatrix() {
  return (
    <div
      className="relative w-full overflow-hidden rounded-[32px] bg-white"
      style={{
        boxShadow:
          "0 32px 90px -48px rgba(127,48,217,0.35), inset 0 0 0 1px rgba(127,48,217,0.12)",
      }}
    >
      <table
        className="w-full table-fixed border-separate border-spacing-0 text-left text-[13px] lg:text-[14px] xl:text-[15px]"
        aria-labelledby="comparison-matrix-caption"
      >
        <caption id="comparison-matrix-caption" className="sr-only">
          Competitive benchmarking matrix comparing Odin AI with Zapier or n8n, UiPath or Workato,
          and Anthropic or Microsoft Copilot across six feature metrics. The Odin AI column is the
          recommended option.
        </caption>
        <colgroup>
          <col style={{ width: "13%" }} />
          <col style={{ width: "19%" }} />
          <col style={{ width: "22%" }} />
          <col style={{ width: "22%" }} />
          <col style={{ width: "24%" }} />
        </colgroup>
        <thead>
          <tr>
            <th
              scope="col"
              id="col-feature"
              className="border-b-2 border-[rgba(127,48,217,0.12)] bg-[#f8f6ff] px-3 py-4 text-[11px] font-bold uppercase tracking-wider text-[#55525B] xl:px-4"
            >
              Feature / Metric
            </th>
            {competitors.map((name) => {
              const meta = columnMeta[name];
              const colId = `col-${competitorSlug(name)}`;
              const isOdin = name === ODIN;

              return (
                <th
                  key={name}
                  scope="col"
                  id={colId}
                  className={`relative border-b px-2 pb-4 text-center align-bottom xl:px-3 ${
                    isOdin
                      ? "z-[1] border-x-2 border-[#7F30D9]/40 pt-3 shadow-[0_8px_28px_-10px_rgba(127,48,217,0.45),inset_0_0_0_1px_rgba(255,255,255,0.6)]"
                      : "border-l border-[rgba(15,23,42,0.06)] pt-4"
                  }`}
                  style={{
                    background: meta.headerBg,
                    borderBottomColor: meta.border,
                    borderBottomWidth: isOdin ? 2 : 1,
                    borderLeftColor: isOdin ? meta.border : undefined,
                    borderRightColor: isOdin ? meta.border : undefined,
                  }}
                >
                  {isOdin && (
                    <span
                      className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#366BFF] via-[#7F30D9] to-[#DF6797]"
                      aria-hidden
                    />
                  )}
                  <div className={`flex flex-col items-center ${isOdin ? "gap-1.5" : ""}`}>
                    {isOdin && (
                      <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#366BFF] to-[#7F30D9] px-1.5 py-px text-[7px] font-bold uppercase tracking-[0.14em] text-white shadow-[0_2px_8px_-3px_rgba(127,48,217,0.55)]">
                        Recommended
                      </span>
                    )}
                    <MatrixColumnHeader competitor={name} />
                  </div>
                  <span className="sr-only">{name}</span>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {comparisonRows.map((row, ri) => {
            const rowId = `row-${featureSlug(row.feature)}`;
            return (
              <tr key={row.feature}>
                <th
                  scope="row"
                  id={rowId}
                  className={`border-b border-[rgba(127,48,217,0.08)] px-3 py-4 text-left align-top text-[13px] font-semibold leading-snug text-[#171A1F] xl:px-4 xl:py-5 xl:text-[14px] ${
                    ri % 2 === 1 ? "bg-[#f7f3ff]/60" : "bg-white"
                  }`}
                >
                    <span
                      className="mb-2 block text-[10px] font-bold uppercase tracking-[0.16em] text-[#7F30D9]/80"
                      aria-hidden
                    >
                      Metric {ri + 1}
                    </span>
                    {row.feature}
                  </th>
                  {competitors.map((name) => {
                    const colId = `col-${competitorSlug(name)}`;
                    const meta = columnMeta[name];
                    const isOdin = name === ODIN;
                    const cell = row.cells[name];

                    return (
                      <td
                        key={name}
                        headers={`${rowId} ${colId}`}
                        className={`border-b align-top px-3 py-4 xl:px-4 xl:py-5 ${
                          isOdin
                            ? "z-[1] border-x-2 border-[#7F30D9]/35 bg-[#f6f1ff] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_4px_20px_-14px_rgba(127,48,217,0.35)]"
                            : `border-l border-[rgba(15,23,42,0.05)] ${ri % 2 === 1 ? "bg-[#faf8ff]/90" : ""}`
                        }`}
                        style={{
                          background: isOdin
                            ? ri % 2 === 1
                              ? "linear-gradient(180deg, rgba(127,48,217,0.14) 0%, rgba(245,240,255,0.98) 100%)"
                              : "linear-gradient(180deg, rgba(127,48,217,0.10) 0%, rgba(250,247,255,1) 100%)"
                            : undefined,
                          borderColor: isOdin ? meta.border : undefined,
                        }}
                      >
                        <span className="sr-only">
                          {name}, {row.feature}:{" "}
                        </span>
                        <CellContent text={cell} emphasized={isOdin} />
                      </td>
                    );
                  })}
                </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
}

function MobileMatrix() {
  return (
    <div className="flex flex-col gap-6 md:hidden" role="list" aria-label="Comparison by metric">
      {comparisonRows.map((row, ri) => (
        <article
          key={row.feature}
          role="listitem"
          className="overflow-hidden rounded-[28px] border border-[rgba(127,48,217,0.12)] bg-white shadow-[var(--shadow-card-sm)]"
          aria-labelledby={`mobile-row-${ri}`}
        >
          <header className="border-b border-[rgba(127,48,217,0.1)] bg-gradient-to-r from-[#f7f3ff] to-white px-5 py-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#7F30D9]">
              Metric {ri + 1}
            </p>
            <h3 id={`mobile-row-${ri}`} className="type-card-title mt-1">
              {row.feature}
            </h3>
          </header>

          <div className="flex flex-col gap-3 p-4">
            {/* Odin first on mobile for scan priority */}
            {[ODIN, ...competitors.filter((c) => c !== ODIN)].map((name) => {
              const meta = columnMeta[name];
              const isOdin = name === ODIN;
              return (
                <div
                  key={name}
                  className={`rounded-2xl p-4 ${
                    isOdin
                      ? "relative overflow-hidden ring-2 ring-[#7F30D9]/50"
                      : ""
                  }`}
                  style={{
                    background: isOdin
                      ? "linear-gradient(160deg, #ebe3ff 0%, #f5f0ff 55%, #ffffff 100%)"
                      : meta.cellBg,
                    boxShadow: isOdin
                      ? "0 16px 40px -16px rgba(127,48,217,0.45), inset 0 0 0 1px rgba(127,48,217,0.25)"
                      : "inset 0 0 0 1px rgba(15,23,42,0.06)",
                  }}
                >
                  {isOdin && (
                    <span
                      className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#366BFF] via-[#7F30D9] to-[#DF6797]"
                      aria-hidden
                    />
                  )}
                  <div
                    className={`mb-3 pb-3 ${isOdin ? "border-b border-[#7F30D9]/20" : "border-b border-[rgba(15,23,42,0.06)]"}`}
                  >
                    {isOdin ? (
                      <div className="flex flex-col items-center gap-1.5">
                        <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[#366BFF] to-[#7F30D9] px-1.5 py-px text-[7px] font-bold uppercase tracking-[0.14em] text-white">
                          Recommended
                        </span>
                        <MatrixColumnHeader competitor={name} />
                      </div>
                    ) : (
                      <MatrixColumnHeader competitor={name} />
                    )}
                  </div>
                  <CellContent text={row.cells[name]} emphasized={isOdin} />
                </div>
              );
            })}
          </div>
        </article>
      ))}
    </div>
  );
}

export default function ComparisonMatrix() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease }}
      className="relative w-full"
    >
      <div
        className="pointer-events-none absolute -inset-4 rounded-[40px] opacity-70 blur-2xl sm:-inset-6"
        style={{
          background:
            "radial-gradient(ellipse at 30% 20%, rgba(127,48,217,0.14) 0%, transparent 55%), radial-gradient(ellipse at 70% 80%, rgba(54,107,255,0.1) 0%, transparent 50%)",
        }}
        aria-hidden
      />

      <div
        className="relative w-full rounded-[36px] p-3 sm:p-5 lg:p-6 xl:p-8"
        style={{
          background: "linear-gradient(160deg, #f7f3ff 0%, #ffffff 42%, #edf6ff 100%)",
          boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.1)",
        }}
      >
        <div className="hidden md:block">
          <DesktopMatrix />
        </div>
        <MobileMatrix />
      </div>
    </motion.div>
  );
}
