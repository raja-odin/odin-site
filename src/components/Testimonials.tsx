"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const testimonials = [
  {
    quote: "Odin replaced three FTEs worth of manual work in our support org. We were up and running in under a week. The ROI was immediate and undeniable.",
    name: "James K.",
    role: "VP Operations",
    company: "Meridian Group",
    initials: "JK",
    color: "#7F30D9",
    metric: "3 FTEs replaced",
    stars: 5,
  },
  {
    quote: "Our sales cycle shortened by 40%. The AI handles all initial qualification — the team just closes. It's the best investment we've made in the last two years.",
    name: "Sarah M.",
    role: "Head of Sales",
    company: "Nexus AI",
    initials: "SM",
    color: "#366BFF",
    metric: "40% shorter sales cycle",
    stars: 5,
  },
  {
    quote: "I was skeptical about AI tools, but Odin actually executes. It's not a chatbot — it's an AI workforce. Our operations team has never been more productive.",
    name: "David L.",
    role: "CEO",
    company: "Orbital Labs",
    initials: "DL",
    color: "#6A4DE9",
    metric: "Operations team 2× more productive",
    stars: 5,
  },
  {
    quote: "Onboarding new hires used to take us two weeks of manual back-and-forth. Odin cut it down to three days. Our HR team can focus on culture, not paperwork.",
    name: "Priya R.",
    role: "Head of People",
    company: "Stratus Corp",
    initials: "PR",
    color: "#10B981",
    metric: "Onboarding: 2 weeks → 3 days",
    stars: 5,
  },
  {
    quote: "We deployed Odin across IT support and helpdesk in two days. 85% of tickets now resolve automatically. Our engineers can focus on things that actually matter.",
    name: "Alex T.",
    role: "CTO",
    company: "Pulse Co",
    initials: "AT",
    color: "#FF7A59",
    metric: "85% tickets auto-resolved",
    stars: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="h-3.5 w-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);

  const visible = [
    testimonials[active % testimonials.length],
    testimonials[(active + 1) % testimonials.length],
    testimonials[(active + 2) % testimonials.length],
  ];

  return (
    <section ref={ref} className="w-full bg-white py-[120px] px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1280px]">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="section-label mb-4"
            >
              Customer Stories
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.62, delay: 0.08, ease }}
              className="text-[clamp(2rem,4vw,44px)] font-bold tracking-[-0.03em] leading-[1.07] text-[#0a0a0a]"
            >
              Trusted by teams{" "}
              <span className="gradient-text">building the future</span>
            </motion.h2>
          </div>

          {/* Nav controls */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-3"
          >
            <button
              onClick={prev}
              className="h-10 w-10 rounded-full flex items-center justify-center transition-all duration-200 text-[#7F30D9]"
              style={{ background: "rgba(127,48,217,0.08)", boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.14)" }}
              aria-label="Previous"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <span className="text-[13px] text-[#55525B] font-medium">
              {active + 1} / {testimonials.length}
            </span>
            <button
              onClick={next}
              className="h-10 w-10 rounded-full flex items-center justify-center transition-all duration-200 text-white"
              style={{ background: "linear-gradient(135deg, #7F30D9, #366BFF)", boxShadow: "0 8px 20px -8px rgba(127,48,217,0.45)" }}
              aria-label="Next"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </motion.div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 overflow-hidden">
          <AnimatePresence mode="popLayout">
            {visible.map((t, i) => (
              <motion.div
                key={`${t.name}-${active}`}
                initial={{ opacity: 0, x: 40, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -40, scale: 0.97 }}
                transition={{ duration: 0.42, delay: i * 0.07, ease }}
                className={`flex flex-col gap-5 rounded-[2rem] p-7 ${i === 2 ? "hidden lg:flex" : "flex"} ${i === 1 ? "hidden md:flex" : ""}`}
                style={{
                  boxShadow: "0 10px 28px -28px rgba(23,26,31,0.3), inset 0 0 0 1px rgba(127,48,217,0.07)",
                }}
              >
                {/* Stars */}
                <StarRating count={t.stars} />

                {/* Quote */}
                <p className="text-[15px] text-[#171A1F] leading-relaxed font-medium flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Metric chip */}
                <div
                  className="self-start rounded-full px-3 py-1.5 text-[12px] font-bold"
                  style={{ background: `${t.color}12`, color: t.color }}
                >
                  {t.metric}
                </div>

                {/* Author */}
                <div className="flex items-center gap-3 pt-1 border-t border-[rgba(127,48,217,0.06)]">
                  <div
                    className="h-9 w-9 rounded-full flex items-center justify-center text-[11px] font-black text-white shrink-0"
                    style={{ background: t.color }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-[13.5px] font-bold text-[#171A1F]">{t.name}</p>
                    <p className="text-[12px] text-[#55525B]">{t.role}, {t.company}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="h-2 rounded-full transition-all duration-300"
              style={{
                width: active === i ? 28 : 8,
                background: active === i ? "#7F30D9" : "rgba(127,48,217,0.2)",
              }}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
