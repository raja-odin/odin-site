"use client";

import {
  useRef,
  useState,
  useEffect,
  useCallback,
  type CSSProperties,
  type RefObject,
} from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useSpring,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { BrandIcon, BrandName } from "./BrandIcons";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const PROMPT =
  "Deploy an autonomous analyst that monitors APAC logistics, flags margin variance above 4%, and sends weekly executive briefs.";

const STATUS_CHIPS: { label: string; icon: BrandName }[] = [
  { label: "Core initialized", icon: "odin" },
  { label: "Schema mapped", icon: "database" },
  { label: "Integrations synced", icon: "zapier" },
  { label: "Agent deployed", icon: "salesforce" },
];

const MANUAL_STEPS = [
  "Use Case",
  "Configuration",
  "Tools Setup",
  "Workflow",
  "Agent Design",
] as const;

const metrics = [
  { value: "10x", label: "Faster Deployment" },
  { value: "Zero", label: "Code Required" },
] as const;

function useMouseInSection(sectionRef: RefObject<HTMLElement | null>) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const smoothX = useSpring(mx, { stiffness: 28, damping: 22, mass: 0.8 });
  const smoothY = useSpring(my, { stiffness: 28, damping: 22, mass: 0.8 });

  const onMove = useCallback(
    (e: React.MouseEvent) => {
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      mx.set((e.clientX - r.left) / r.width);
      my.set((e.clientY - r.top) / r.height);
    },
    [mx, my, sectionRef]
  );

  const onLeave = useCallback(() => {
    mx.set(0.5);
    my.set(0.5);
  }, [mx, my]);

  return { smoothX, smoothY, onMove, onLeave };
}

function useCardTilt(cardRef: RefObject<HTMLDivElement | null>, reduceMotion: boolean | null) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onCardMove = useCallback(
    (e: React.MouseEvent) => {
      if (reduceMotion) return;
      const el = cardRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      setTilt({ rx: -py * 7, ry: px * 9 });
    },
    [cardRef, reduceMotion]
  );

  const onCardLeave = useCallback(() => setTilt({ rx: 0, ry: 0 }), []);

  return { tilt, onCardMove, onCardLeave };
}

function FloatingSparkles({ reduced }: { reduced: boolean }) {
  const spots = [
    { t: 12, l: 8, d: 2.4, delay: 0 },
    { t: 22, l: 78, d: 3.1, delay: 0.4 },
    { t: 68, l: 14, d: 2.8, delay: 0.2 },
    { t: 45, l: 92, d: 3.4, delay: 0.6 },
    { t: 88, l: 44, d: 2.6, delay: 0.3 },
    { t: 30, l: 52, d: 3.8, delay: 0.8 },
  ];
  if (reduced) {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {spots.slice(0, 3).map((s, i) => (
          <div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-[#7F30D9]/25"
            style={{ top: `${s.t}%`, left: `${s.l}%` }}
          />
        ))}
      </div>
    );
  }
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {spots.map((s, i) => (
        <motion.div
          key={i}
          className="absolute h-1 w-1 rounded-full bg-gradient-to-br from-[#7F30D9]/40 to-[#366BFF]/35 blur-[0.5px]"
          style={{ top: `${s.t}%`, left: `${s.l}%` }}
          animate={{ y: [0, -10, 0], opacity: [0.25, 0.55, 0.25] }}
          transition={{ duration: s.d, repeat: Infinity, ease: "easeInOut", delay: s.delay }}
        />
      ))}
    </div>
  );
}

function BottomConnector() {
  return (
    <div className="pointer-events-none relative mt-16 h-24 w-full overflow-hidden sm:mt-20">
      <svg
        className="absolute bottom-0 left-1/2 h-full w-[min(100%,900px)] -translate-x-1/2 text-[#7F30D9]/20"
        viewBox="0 0 900 96"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden
      >
        <defs>
          <linearGradient id="autopilot-connector-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgb(127,48,217)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="rgb(54,107,255)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M120 8 L120 40 Q120 72 450 88 Q780 72 780 40 L780 8"
          fill="none"
          stroke="url(#autopilot-connector-grad)"
          strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1.2, ease }}
        />
        <motion.path
          d="M300 0 L300 36 M600 0 L600 36 M450 20 L450 88"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.45 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.8 }}
        />
      </svg>
      <motion.div
        className="absolute bottom-1 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1"
        initial={{ opacity: 0, y: -6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.9, duration: 0.5 }}
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#55525B]/45">
          How it works
        </span>
        <div className="h-6 w-px bg-gradient-to-b from-[rgba(127,48,217,0.35)] to-transparent" />
      </motion.div>
    </div>
  );
}

export default function OdinAutopilot() {
  const sectionRef = useRef<HTMLElement>(null);
  const manualCardRef = useRef<HTMLDivElement>(null);
  const autopilotCardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const reduceMotion = useReducedMotion();

  const { smoothX, smoothY, onMove, onLeave } = useMouseInSection(sectionRef);
  const glowLeft = useTransform(smoothX, [0, 1], ["8%", "92%"]);
  const glowTop = useTransform(smoothY, [0, 1], ["12%", "88%"]);

  const manualTilt = useCardTilt(manualCardRef, reduceMotion);
  const autopilotTilt = useCardTilt(autopilotCardRef, reduceMotion);

  const [typed, setTyped] = useState("");
  const [activeChips, setActiveChips] = useState(0);
  const [autoTimerDone, setAutoTimerDone] = useState(false);
  const [manualPulse, setManualPulse] = useState(0);

  /* Cursor-driven gradient on Autopilot card */
  const [gradPos, setGradPos] = useState({ x: 50, y: 40 });

  const onSectionMove = useCallback(
    (e: React.MouseEvent) => {
      onMove(e);
      const r = autopilotCardRef.current?.getBoundingClientRect();
      if (!r) return;
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      setGradPos({
        x: Math.max(0, Math.min(100, x)),
        y: Math.max(0, Math.min(100, y)),
      });
    },
    [onMove]
  );

  /* Typing + chips + timer when section visible */
  useEffect(() => {
    if (!inView || reduceMotion) {
      if (inView && reduceMotion) {
        setTyped(PROMPT);
        setActiveChips(STATUS_CHIPS.length);
        setAutoTimerDone(true);
      }
      return;
    }
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setTyped(PROMPT.slice(0, i));
      if (i >= PROMPT.length) {
        window.clearInterval(id);
        STATUS_CHIPS.forEach((_, idx) => {
          window.setTimeout(() => setActiveChips((c) => Math.max(c, idx + 1)), 180 + idx * 220);
        });
        window.setTimeout(() => setAutoTimerDone(true), 180 + STATUS_CHIPS.length * 220 + 400);
      }
    }, 26);
    return () => window.clearInterval(id);
  }, [inView, reduceMotion]);

  /* Manual card slow pulse */
  useEffect(() => {
    if (!inView || reduceMotion) return;
    const id = window.setInterval(() => setManualPulse((p) => p + 1), 1400);
    return () => window.clearInterval(id);
  }, [inView, reduceMotion]);

  const autopilotCardStyle: CSSProperties = {
    background: `
      radial-gradient(120% 100% at ${gradPos.x}% ${gradPos.y}%,
        rgba(255, 120, 200, 0.35) 0%,
        rgba(127, 48, 217, 0.92) 38%,
        rgba(54, 107, 255, 0.75) 100%
      )
    `,
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="odin-autopilot-heading"
      onMouseMove={onSectionMove}
      onMouseLeave={() => {
        onLeave();
        manualTilt.onCardLeave();
        autopilotTilt.onCardLeave();
        setGradPos({ x: 50, y: 40 });
      }}
      className="relative isolate w-full overflow-hidden px-4 sm:px-6 lg:px-10"
      style={{
        paddingTop: "120px",
        paddingBottom: "120px",
        background: "#F8FAFC",
      }}
    >
      {/* Top transition from Partners */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#f9f7ff]/90 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[rgba(127,48,217,0.18)] to-transparent"
        aria-hidden
      />

      {/* Cursor-following radial glow */}
      <motion.div
        className="pointer-events-none absolute h-[min(85vw,720px)] w-[min(85vw,720px)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-[100px]"
        style={{
          left: glowLeft,
          top: glowTop,
          background: "radial-gradient(circle, rgba(127,48,217,0.14) 0%, rgba(54,107,255,0.08) 42%, transparent 68%)",
        }}
        aria-hidden
      />

      {/* Static purple + blue ambience */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div
          className="absolute -right-24 top-1/4 h-[420px] w-[420px] rounded-full opacity-50"
          style={{
            background: "radial-gradient(circle, rgba(127,48,217,0.10) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -left-20 bottom-1/4 h-[380px] w-[380px] rounded-full opacity-45"
          style={{
            background: "radial-gradient(circle, rgba(54,107,255,0.09) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Subtle grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(127,48,217,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(127,48,217,0.04) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden
      />

      <FloatingSparkles reduced={!!reduceMotion} />

      <div className="relative mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
          {/* ─── Left column ─── */}
          <div className="order-1 lg:order-none">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, ease }}
              className="section-label mb-4 sm:mb-5"
            >
              New product release
            </motion.p>

            <div className="overflow-hidden">
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.65, delay: 0.06, ease }}
              >
                <h2 id="odin-autopilot-heading" className="type-product-title text-[#171A1F]">
                  <span className="block">
                    Odin{" "}
                    <span className="relative inline-block">
                      <motion.span
                        className="inline-block cursor-default bg-[length:220%_auto] bg-clip-text font-semibold text-transparent"
                        style={{
                          backgroundImage:
                            "linear-gradient(115deg, #7F30D9 0%, #E94BA8 22%, #366BFF 48%, #7F30D9 72%, #F5A8D8 100%)",
                          backgroundPosition: "0% 50%",
                          WebkitBackgroundClip: "text",
                          backgroundClip: "text",
                        }}
                        whileHover={
                          reduceMotion
                            ? {}
                            : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }
                        }
                        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                      >
                        Autopilot
                      </motion.span>
                    </span>
                  </span>
                  <motion.span
                    className="mt-2 block"
                    initial={{ opacity: 0, y: 22 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.18, ease }}
                  >
                    Hours to Minutes
                  </motion.span>
                </h2>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.22, ease }}
              className="mt-5 max-w-xl type-section-copy"
            >
              Deploy production-ready AI agents in minutes using natural language instead of weeks of
              setup.
            </motion.p>

            <div className="mt-8 grid max-w-xl grid-cols-2 gap-3 sm:gap-4">
              {metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.28 + i * 0.08, ease }}
                  whileHover={reduceMotion ? {} : { y: -4, transition: { duration: 0.22 } }}
                  className="rounded-3xl bg-white px-2 py-4 text-center shadow-[0_14px_40px_-28px_rgba(23,26,31,0.28)] ring-1 ring-[rgba(127,48,217,0.07)] transition-shadow duration-300 hover:shadow-[0_20px_48px_-22px_rgba(127,48,217,0.22)] sm:px-3 sm:py-5"
                >
                  <div className="text-[clamp(1.25rem,3.5vw,1.75rem)] font-semibold tracking-[-0.03em] text-[#7F30D9]">
                    {m.value}
                  </div>
                  <div className="mt-1.5 text-[9px] font-semibold uppercase leading-tight tracking-[0.1em] text-[#55525B]/70 sm:text-[10px] sm:tracking-[0.12em]">
                    {m.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.52, ease }}
              className="mt-10 flex flex-col items-start gap-2"
            >
              <a href="#" className="btn-primary group min-w-[220px]">
                <span>Try Odin Autopilot</span>
                <svg
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
                <span className="gradient-bar" />
              </a>
              <p className="text-[13px] text-[#55525B]/80">Launch your first autonomous workflow today.</p>
            </motion.div>
          </div>

          {/* ─── Right column — comparison ─── */}
          <div className="order-2 flex min-w-0 flex-col gap-4 sm:gap-5 lg:order-none">
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-5 lg:min-h-[520px]">
              {/* Manual */}
              <motion.div
                ref={manualCardRef}
                onMouseMove={manualTilt.onCardMove}
                onMouseLeave={manualTilt.onCardLeave}
                initial={{ opacity: 0, x: reduceMotion ? 0 : -36 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.12, ease }}
                style={{
                  transform: `perspective(1000px) rotateX(${manualTilt.tilt.rx}deg) rotateY(${manualTilt.tilt.ry}deg)`,
                  transformStyle: "preserve-3d",
                }}
                className="relative flex min-h-[280px] flex-1 flex-col rounded-3xl p-5 shadow-[0_18px_50px_-30px_rgba(54,107,255,0.35)] ring-1 ring-white/40 sm:min-h-0 sm:min-h-[300px] sm:p-6 lg:min-h-0"
              >
                <div
                  className="absolute inset-0 rounded-3xl"
                  style={{
                    background: "linear-gradient(165deg, #e8f0ff 0%, #dce8fc 45%, #cfdcf5 100%)",
                  }}
                />
                <div className="relative z-10 flex flex-1 flex-col">
                  <h3 className="text-[15px] font-semibold tracking-[-0.02em] text-[#0f2744] sm:text-base">
                    Manual Agent Build
                  </h3>
                  <div className="mt-5 flex flex-1 flex-col justify-center gap-0">
                    {MANUAL_STEPS.map((step, i) => (
                      <div key={step} className="flex items-stretch gap-0">
                        <div className="flex flex-1 flex-col items-center">
                          <motion.div
                            className="w-full rounded-xl bg-white/85 px-2.5 py-2.5 text-center shadow-sm ring-1 ring-[rgba(54,107,255,0.12)] sm:px-3 sm:py-3"
                            animate={{
                              boxShadow:
                                manualPulse % 5 === i % 5
                                  ? "0 0 0 1px rgba(54,107,255,0.2), 0 8px 24px -12px rgba(54,107,255,0.25)"
                                  : "0 0 0 1px rgba(54,107,255,0.1), 0 4px 14px -10px rgba(54,107,255,0.15)",
                            }}
                            transition={{ duration: 0.9, ease: "easeInOut" }}
                          >
                            <span className="text-[11px] font-semibold leading-tight text-[#1a3a5c] sm:text-[12px]">
                              {step}
                            </span>
                          </motion.div>
                          {i < MANUAL_STEPS.length - 1 && (
                            <motion.div
                              className="flex h-7 w-full flex-col items-center justify-center sm:h-8"
                              initial={{ opacity: 0.3 }}
                              animate={inView ? { opacity: [0.25, 0.65, 0.25] } : {}}
                              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
                            >
                              <div className="h-full w-px bg-gradient-to-b from-[rgba(54,107,255,0.45)] to-[rgba(54,107,255,0.15)]" />
                              <svg className="-mt-1 h-3 w-3 text-[#366BFF]/60" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M10 14l-6-6h12l-6 6z" />
                              </svg>
                            </motion.div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-auto border-t border-[rgba(54,107,255,0.12)] pt-4 text-center">
                    <motion.span
                      className="block font-mono text-[clamp(1.75rem,4vw,2.25rem)] font-semibold tabular-nums text-[#1a3a5c]"
                      animate={inView && !reduceMotion ? { opacity: [1, 0.72, 1] } : {}}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    >
                      3:45
                    </motion.span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3d5a7a]/80">
                      Hours
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Autopilot */}
              <motion.div
                ref={autopilotCardRef}
                onMouseMove={autopilotTilt.onCardMove}
                onMouseLeave={autopilotTilt.onCardLeave}
                initial={{ opacity: 0, x: reduceMotion ? 0 : 36 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2, ease }}
                style={{
                  ...autopilotCardStyle,
                  transform: `perspective(1000px) rotateX(${autopilotTilt.tilt.rx}deg) rotateY(${autopilotTilt.tilt.ry}deg)`,
                  transformStyle: "preserve-3d",
                }}
                className="relative flex min-h-[320px] flex-1 flex-col overflow-hidden rounded-3xl p-5 text-white shadow-[0_24px_60px_-24px_rgba(127,48,217,0.55)] ring-2 ring-white/25 sm:min-h-[300px] sm:p-6 lg:min-h-0"
              >
                <motion.div
                  className="pointer-events-none absolute inset-0 rounded-3xl"
                  animate={
                    reduceMotion
                      ? {}
                      : {
                          boxShadow: [
                            "inset 0 0 0 1px rgba(255,255,255,0.2)",
                            "inset 0 0 0 1px rgba(255,255,255,0.45), 0 0 48px -8px rgba(255,180,220,0.35)",
                            "inset 0 0 0 1px rgba(255,255,255,0.2)",
                          ],
                        }
                  }
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                />
                {!reduceMotion && (
                  <motion.div
                    className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/20 blur-2xl"
                    animate={{ opacity: [0.2, 0.45, 0.2], scale: [1, 1.08, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  />
                )}
                <div className="relative z-10 flex flex-1 flex-col">
                  <div className="flex items-center gap-2">
                    <h3 className="text-[15px] font-semibold tracking-[-0.02em] sm:text-base">Odin Autopilot</h3>
                    {!reduceMotion && (
                      <>
                        <span className="text-[10px] opacity-90">✦</span>
                        <span className="text-[10px] opacity-70">✦</span>
                      </>
                    )}
                  </div>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/75">
                    Prompt in Natural Language
                  </p>
                  <div
                    className="relative mt-4 overflow-hidden rounded-2xl border border-white/25 px-3 py-3 backdrop-blur-md sm:px-4 sm:py-3.5"
                    style={{ background: "rgba(255,255,255,0.12)" }}
                  >
                    {!reduceMotion && (
                      <motion.div
                        className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                        animate={inView ? { x: ["0%", "200%"] } : {}}
                        transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 3.5, ease: "easeInOut" }}
                      />
                    )}
                    <p className="relative text-[12px] font-medium leading-relaxed text-white/95 sm:text-[13px]">
                      {typed}
                      {typed.length < PROMPT.length && (
                        <span className="ml-0.5 inline-block h-4 w-px animate-pulse bg-white/80 align-middle" />
                      )}
                    </p>
                  </div>
                  <ul className="mt-4 flex flex-col gap-2">
                    {STATUS_CHIPS.map((chip, i) => (
                      <motion.li
                        key={chip.label}
                        initial={{ opacity: 0, x: -8 }}
                        animate={activeChips > i ? { opacity: 1, x: 0 } : { opacity: 0.2, x: 0 }}
                        transition={{ duration: 0.35, ease }}
                        className="flex items-center gap-2 text-[11.5px] font-medium text-white/90 sm:text-[12px]"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/14 ring-1 ring-white/18">
                          <BrandIcon name={chip.icon} className="h-3.5 w-3.5" />
                        </span>
                        {chip.label}
                      </motion.li>
                    ))}
                  </ul>
                  <div className="mt-auto border-t border-white/20 pt-4 text-center">
                    <motion.span
                      className="block font-mono text-[clamp(1.75rem,4vw,2.25rem)] font-semibold tabular-nums text-white"
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={autoTimerDone ? { opacity: 1, scale: 1 } : {}}
                      transition={{ type: "spring", stiffness: 260, damping: 22 }}
                    >
                      {autoTimerDone ? "00:10" : "—:——"}
                    </motion.span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70">
                      Minutes
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <BottomConnector />
      </div>
    </section>
  );
}
