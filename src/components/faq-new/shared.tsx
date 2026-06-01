"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import type { ContentBlock } from "@/data/faq-new";

export const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

export const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, i) => {
        if (block.type === "paragraph") {
          return (
            <p key={i} className="type-card-copy text-[15px] leading-relaxed text-[#55525B]">
              {block.text}
            </p>
          );
        }
        if (block.type === "quote") {
          return (
            <blockquote
              key={i}
              className="rounded-2xl border-l-4 border-[#7F30D9] bg-[#faf8ff] px-5 py-4 text-[15px] italic leading-relaxed text-[#171A1F]"
            >
              &ldquo;{block.text}&rdquo;
              {block.attribution && (
                <footer className="mt-2 text-[13px] font-medium not-italic text-[#7F30D9]">
                  {block.attribution}
                </footer>
              )}
            </blockquote>
          );
        }
        if (block.type === "bullets") {
          return (
            <ul key={i} className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[#55525B]">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        if (block.type === "related") {
          return (
            <p key={i} className="text-[14px] font-medium text-[#7F30D9]">
              {block.text}
            </p>
          );
        }
        return null;
      })}
    </div>
  );
}

export function ProseParagraph({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`type-card-copy text-[15px] leading-relaxed text-[#55525B] sm:text-[16px] ${className}`}>
      {children}
    </p>
  );
}

export function SectionIntro({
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

export function CardSurface({
  children,
  className = "",
  highlight = false,
}: {
  children: ReactNode;
  className?: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[24px] bg-white p-6 sm:p-8 ${className}`}
      style={{
        background: highlight
          ? "linear-gradient(160deg, #ebe3ff 0%, #f8f4ff 48%, #ffffff 100%)"
          : "#ffffff",
        boxShadow: highlight
          ? "0 24px 60px -24px rgba(127,48,217,0.35), inset 0 0 0 2px rgba(127,48,217,0.2)"
          : "0 18px 50px -36px rgba(23,26,31,0.22), inset 0 0 0 1px rgba(127,48,217,0.08)",
      }}
    >
      {children}
    </div>
  );
}

export function IconBadge({ children }: { children: ReactNode }) {
  return (
    <span
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
      style={{
        background: "linear-gradient(135deg, #366BFF 0%, #7F30D9 100%)",
        boxShadow: "0 4px 14px -4px rgba(127,48,217,0.45)",
      }}
    >
      {children}
    </span>
  );
}
