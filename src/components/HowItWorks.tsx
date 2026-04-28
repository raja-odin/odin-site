"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const STEP_MS  = 5200;
const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

// ─── Typing cursor ────────────────────────────────────────────────────────────
function TypingText({ text, speed = 36, active }: { text: string; speed?: number; active: boolean }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (!active) { setIdx(0); return; }
    const id = setInterval(() => setIdx(i => Math.min(i + 1, text.length)), speed);
    return () => clearInterval(id);
  }, [text, speed, active]);
  return (
    <>
      {text.slice(0, idx)}
      {idx < text.length && (
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.75, repeat: Infinity }}
          className="inline-block w-[2px] h-[1em] bg-[#7F30D9] align-middle ml-px rounded-full"
        />
      )}
    </>
  );
}

// ─── Panel 1 · Describe ───────────────────────────────────────────────────────
const PROMPT = "Handle all customer support tickets automatically";
const TAGS   = ["Automation", "Support", "24/7 Active", "Email", "Slack", "WhatsApp"];
const CHECKS = ["Request understood", "Scope defined", "Agent ready to build"];

function DescribePanel({ active }: { active: boolean }) {
  const [phase, setPhase] = useState<"typing" | "tags" | "checks">("typing");
  useEffect(() => {
    if (!active) { setPhase("typing"); return; }
    const t1 = setTimeout(() => setPhase("tags"),   PROMPT.length * 36 + 350);
    const t2 = setTimeout(() => setPhase("checks"), PROMPT.length * 36 + 1100);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [active]);

  return (
    <div className="flex flex-col gap-5 p-6 h-full">
      {/* Header */}
      <div className="flex items-center gap-2.5">
        <div className="h-7 w-7 rounded-lg flex items-center justify-center text-white text-xs font-black shrink-0"
          style={{ background: "linear-gradient(135deg,#366BFF,#7F30D9)" }}>O</div>
        <span className="text-[13px] font-semibold text-[#55525B]">Odin AI · Describe your outcome</span>
        <motion.span animate={{ scale: [1,1.5,1] }} transition={{ duration: 1.8, repeat: Infinity }}
          className="ml-auto h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
      </div>

      {/* Prompt box */}
      <div className="rounded-2xl p-4 min-h-[88px] flex flex-col gap-1.5"
        style={{ background: "rgba(127,48,217,0.04)", boxShadow: "inset 0 0 0 1.5px rgba(127,48,217,0.16)" }}>
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7F30D9]/60">What should your agent do?</p>
        <p className="text-[15px] font-semibold text-[#0a0a0a] leading-snug">
          <TypingText text={PROMPT} active={active} />
        </p>
      </div>

      {/* Tags */}
      <AnimatePresence>
        {phase !== "typing" && (
          <motion.div initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} className="flex flex-col gap-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7F30D9]/50">Odin understands</p>
            <div className="flex flex-wrap gap-1.5">
              {TAGS.map((tag, i) => (
                <motion.span key={tag} initial={{ opacity:0, scale:0.8 }} animate={{ opacity:1, scale:1 }}
                  transition={{ delay: i * 0.09, ease }}
                  className="rounded-full px-3 py-1 text-[12px] font-semibold text-[#7F30D9]"
                  style={{ background: "rgba(127,48,217,0.09)", boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.12)" }}>
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Checks */}
      <AnimatePresence>
        {phase === "checks" && (
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} className="mt-auto flex flex-col gap-2">
            {CHECKS.map((c, i) => (
              <motion.div key={c} initial={{ opacity:0, x:-8 }} animate={{ opacity:1, x:0 }}
                transition={{ delay: i * 0.14, ease }}
                className="flex items-center gap-2.5">
                <div className="h-5 w-5 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: "rgba(16,185,129,0.14)" }}>
                  <svg className="h-3 w-3 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-[13px] font-medium text-[#171A1F]">{c}</span>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Panel 2 · Build ──────────────────────────────────────────────────────────
const TOOLS = [
  { name:"Slack",  abbr:"Sl", color:"#4A154B", angle:-90  },
  { name:"Gmail",  abbr:"Gm", color:"#EA4335", angle:-30  },
  { name:"CRM",    abbr:"CR", color:"#00A1E0", angle: 30  },
  { name:"Email",  abbr:"Em", color:"#0F9D58", angle: 90  },
  { name:"Sheets", abbr:"Sh", color:"#F59E0B", angle: 150 },
  { name:"Zapier", abbr:"Zp", color:"#FF4A00", angle: 210 },
];
const R_ORBIT = 95;
const C_SIZE  = 280;

function BuildPanel({ active }: { active: boolean }) {
  const [connected, setConnected] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!active) { setConnected(0); setDone(false); return; }
    const ids = TOOLS.map((_, i) =>
      setTimeout(() => setConnected(c => Math.max(c, i + 1)), i * 430 + 350)
    );
    ids.push(setTimeout(() => setDone(true), TOOLS.length * 430 + 750));
    return () => ids.forEach(clearTimeout);
  }, [active]);

  const cx = C_SIZE / 2;
  const cy = C_SIZE / 2;

  return (
    <div className="flex flex-col gap-4 p-6 h-full">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-semibold text-[#55525B]">Building your agent...</span>
        <motion.div animate={{ opacity: done ? 1 : 0 }} className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-[12px] font-bold text-emerald-600">Agent ready</span>
        </motion.div>
      </div>

      {/* Orbital diagram */}
      <div className="flex-1 flex items-center justify-center">
        <div className="relative" style={{ width: C_SIZE, height: C_SIZE }}>
          {/* SVG lines */}
          <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox={`0 0 ${C_SIZE} ${C_SIZE}`}>
            {TOOLS.map((tool, i) => {
              const rad = (tool.angle * Math.PI) / 180;
              const tx  = cx + R_ORBIT * Math.cos(rad);
              const ty  = cy + R_ORBIT * Math.sin(rad);
              return (
                <motion.path
                  key={tool.name}
                  d={`M ${cx} ${cy} L ${tx} ${ty}`}
                  stroke="rgba(127,48,217,0.22)"
                  strokeWidth={1.5}
                  strokeDasharray="5 4"
                  fill="none"
                  initial={{ pathLength:0, opacity:0 }}
                  animate={i < connected ? { pathLength:1, opacity:1 } : { pathLength:0, opacity:0 }}
                  transition={{ duration:0.42, ease }}
                />
              );
            })}
          </svg>

          {/* Center ODIN node */}
          <div className="absolute" style={{ left: cx, top: cy, transform: "translate(-50%,-50%)" }}>
            <div className="relative">
              <div className="h-14 w-14 rounded-2xl flex items-center justify-center text-white font-black text-xl"
                style={{ background: "linear-gradient(135deg,#366BFF,#6A4DE9,#7F30D9)", boxShadow: "0 8px 28px -8px rgba(127,48,217,0.55)" }}>O</div>
              <div className="absolute inset-0 rounded-2xl blur-2xl scale-[1.8] opacity-30"
                style={{ background: "linear-gradient(135deg,#366BFF,#7F30D9)" }} />
            </div>
          </div>

          {/* Tool nodes */}
          {TOOLS.map((tool, i) => {
            const rad = (tool.angle * Math.PI) / 180;
            const tx  = cx + R_ORBIT * Math.cos(rad);
            const ty  = cy + R_ORBIT * Math.sin(rad);
            return (
              <motion.div key={tool.name} className="absolute"
                style={{ left: tx, top: ty, transform: "translate(-50%,-50%)" }}
                initial={{ scale:0, opacity:0 }}
                animate={i < connected ? { scale:1, opacity:1 } : { scale:0, opacity:0 }}
                transition={{ duration:0.32, ease }}>
                <div className="h-10 w-10 rounded-xl flex items-center justify-center text-white text-[10px] font-black shadow-md"
                  style={{ background: tool.color }}>
                  {tool.abbr}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Progress bar */}
      <div>
        <div className="flex justify-between text-[12px] mb-1.5">
          <span className="text-[#55525B]">{connected} of {TOOLS.length} tools connected</span>
          <span className="font-bold text-[#7F30D9]">{Math.round((connected / TOOLS.length) * 100)}%</span>
        </div>
        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(127,48,217,0.10)" }}>
          <motion.div className="h-full rounded-full"
            style={{ background: "linear-gradient(to right,#366BFF,#7F30D9)" }}
            animate={{ width: `${(connected / TOOLS.length) * 100}%` }}
            transition={{ duration:0.42, ease }} />
        </div>
      </div>
    </div>
  );
}

// ─── Panel 3 · Execute ────────────────────────────────────────────────────────
const FEED = [
  { spin:false, text:"Ticket #1204 resolved automatically",      tag:"Support", time:"now", ok:true  },
  { spin:false, text:"Lead 'Acme Corp' qualified → CRM",         tag:"Sales",   time:"12s", ok:true  },
  { spin:true,  text:"Processing ticket #1205 with AI context",  tag:"Support", time:"now", ok:false },
  { spin:false, text:"Invoice #2847 generated & dispatched",     tag:"Finance", time:"34s", ok:true  },
  { spin:false, text:"Onboarding email sent to new hire",        tag:"HR",      time:"58s", ok:true  },
];

function ExecutePanel({ active }: { active: boolean }) {
  const [visible, setVisible] = useState(0);
  useEffect(() => {
    if (!active) { setVisible(0); return; }
    const ids = FEED.map((_, i) => setTimeout(() => setVisible(v => Math.max(v, i + 1)), i * 480 + 200));
    return () => ids.forEach(clearTimeout);
  }, [active]);

  return (
    <div className="flex flex-col gap-4 p-6 h-full">
      <div className="flex items-center gap-2.5">
        <motion.span animate={{ scale:[1,1.5,1] }} transition={{ duration:1.8, repeat:Infinity }}
          className="h-2.5 w-2.5 rounded-full bg-emerald-500 shrink-0" />
        <span className="text-[13px] font-semibold text-[#171A1F]">Agent running live</span>
        <span className="ml-auto rounded-full px-2.5 py-0.5 text-[11px] font-bold text-[#7F30D9]"
          style={{ background: "rgba(127,48,217,0.08)" }}>24/7 active</span>
      </div>

      <div className="flex flex-col gap-2 flex-1 overflow-hidden">
        {FEED.map((item, i) => (
          i < visible && (
            <motion.div key={item.text}
              initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}
              transition={{ duration:0.32, ease }}
              className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 bg-white"
              style={{ boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.07)" }}>
              <div className={`h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${item.ok ? "bg-emerald-500/15" : "bg-[#366BFF]/10"}`}>
                {item.spin ? (
                  <motion.svg className="h-3 w-3 text-[#366BFF]"
                    animate={{ rotate:360 }} transition={{ duration:1.1, repeat:Infinity, ease:"linear" }}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </motion.svg>
                ) : (
                  <svg className="h-3 w-3 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <span className="text-[12.5px] font-medium text-[#171A1F] flex-1 leading-snug">{item.text}</span>
              <span className="text-[10px] text-[#55525B]/40 shrink-0">{item.time}</span>
              <span className="shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#7F30D9]/60"
                style={{ background: "rgba(127,48,217,0.06)" }}>{item.tag}</span>
            </motion.div>
          )
        ))}
      </div>

      {visible >= 4 && (
        <motion.div initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}
          className="grid grid-cols-3 gap-2">
          {[["127","Tasks done"],["3.2h","Time saved"],["100%","Accuracy"]].map(([val,label]) => (
            <div key={label} className="flex flex-col items-center rounded-xl py-3"
              style={{ background: "rgba(127,48,217,0.05)", boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.08)" }}>
              <span className="text-[19px] font-black text-[#7F30D9] tracking-tight leading-none">{val}</span>
              <span className="text-[10px] text-[#55525B]/55 font-medium mt-0.5">{label}</span>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
}

// ─── Steps config ─────────────────────────────────────────────────────────────
type StepPanel = ({ active }: { active: boolean }) => React.JSX.Element;

const STEPS: { num:string; phase:string; heading:string; body:string; Panel:StepPanel }[] = [
  {
    num:     "01",
    phase:   "Describe",
    heading: "Tell Odin what you need",
    body:    "Describe your outcome in plain language. No code, no flowcharts, no technical setup — just your intent.",
    Panel:   DescribePanel,
  },
  {
    num:     "02",
    phase:   "Build",
    heading: "Odin assembles your agent",
    body:    "Odin maps your request to tools, permissions, and logic — then builds the agent configured for your workflow.",
    Panel:   BuildPanel,
  },
  {
    num:     "03",
    phase:   "Execute",
    heading: "It runs your business",
    body:    "Your agent executes continuously — completing tasks, updating systems, and moving work forward around the clock.",
    Panel:   ExecutePanel,
  },
];

// ─── Section ──────────────────────────────────────────────────────────────────
export default function HowItWorks() {
  const [active, setActive]       = useState(0);
  const [progressKey, setProgressKey] = useState(0);
  const ref     = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const inView  = useInView(ref, { once: true, margin: "-80px" });

  const goTo = useCallback((idx: number) => {
    clearTimeout(timerRef.current);
    setActive(idx);
    setProgressKey(k => k + 1);
  }, []);

  useEffect(() => {
    timerRef.current = setTimeout(() => {
      setActive(a => {
        const next = (a + 1) % STEPS.length;
        setProgressKey(k => k + 1);
        return next;
      });
    }, STEP_MS);
    return () => clearTimeout(timerRef.current);
  }, [active]);

  return (
    <section
      ref={ref}
      className="w-full px-4 sm:px-6 lg:px-10 relative overflow-hidden"
      style={{
        paddingTop: "120px",
        paddingBottom: "120px",
        background: "linear-gradient(160deg, #fafbff 0%, #f2eeff 45%, #edf4ff 100%)",
      }}
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 right-0 h-[600px] w-[700px]"
          style={{ background: "radial-gradient(ellipse at top-right, rgba(54,107,255,0.07) 0%, transparent 62%)" }} />
        <div className="absolute bottom-0 left-0 h-[500px] w-[600px]"
          style={{ background: "radial-gradient(ellipse at bottom-left, rgba(127,48,217,0.09) 0%, transparent 62%)" }} />
      </div>

      <div className="relative mx-auto max-w-[1280px]">

        {/* Header */}
        <div className="max-w-xl mx-auto text-center mb-16">
          <motion.p initial={{ opacity:0, y:10 }} animate={inView ? { opacity:1, y:0 } : {}}
            transition={{ duration:0.5 }} className="section-label mb-5">
            How It Works
          </motion.p>
          <motion.h2 initial={{ opacity:0, y:20 }} animate={inView ? { opacity:1, y:0 } : {}}
            transition={{ duration:0.62, delay:0.08, ease }}
            className="text-[clamp(2rem,4.5vw,52px)] font-bold tracking-[-0.035em] leading-[1.05] text-[#0a0a0a]">
            From idea{" "}
            <span className="gradient-text">to execution</span>{" "}
            in minutes
          </motion.h2>
          <motion.p initial={{ opacity:0, y:14 }} animate={inView ? { opacity:1, y:0 } : {}}
            transition={{ duration:0.6, delay:0.16, ease }}
            className="mt-4 text-[17px] text-[#55525B] leading-relaxed">
            Three steps. No engineers. Immediate impact.
          </motion.p>
        </div>

        {/* Main interactive split */}
        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-5 items-stretch">

          {/* Left — step navigator */}
          <div className="flex flex-col gap-3">
            {STEPS.map((step, i) => {
              const isActive = active === i;
              return (
                <motion.button key={step.num} onClick={() => goTo(i)}
                  initial={{ opacity:0, x:-20 }}
                  animate={inView ? { opacity:1, x:0 } : {}}
                  transition={{ duration:0.5, delay:0.2 + i * 0.09, ease }}
                  className="group relative text-left rounded-2xl p-5 transition-all duration-300 cursor-pointer"
                  style={{
                    background: isActive ? "white" : "rgba(255,255,255,0.45)",
                    boxShadow: isActive
                      ? "0 8px 32px -24px rgba(127,48,217,0.28), inset 0 0 0 1.5px rgba(127,48,217,0.18)"
                      : "inset 0 0 0 1px rgba(127,48,217,0.07)",
                  }}>

                  {/* Active left bar */}
                  {isActive && (
                    <motion.div layoutId="activeBar"
                      className="absolute left-0 top-4 bottom-4 w-[3px] rounded-full"
                      style={{ background: "linear-gradient(to bottom,#366BFF,#7F30D9)" }} />
                  )}

                  <div className="flex items-center gap-3 mb-2.5">
                    <div className="h-8 w-8 rounded-xl flex items-center justify-center text-[12px] font-black shrink-0 transition-all duration-300"
                      style={{
                        background: isActive ? "linear-gradient(135deg,#366BFF,#7F30D9)" : "rgba(127,48,217,0.08)",
                        color: isActive ? "white" : "#7F30D9",
                        boxShadow: isActive ? "0 4px 14px -6px rgba(127,48,217,0.50)" : "none",
                      }}>
                      {step.num}
                    </div>
                    <span className={`text-[11px] font-bold uppercase tracking-[0.13em] transition-colors duration-300 ${isActive ? "text-[#7F30D9]" : "text-[#55525B]/45"}`}>
                      {step.phase}
                    </span>
                    {isActive && (
                      <motion.div className="ml-auto h-2 w-2 rounded-full bg-emerald-500"
                        animate={{ scale:[1,1.4,1] }} transition={{ duration:1.6, repeat:Infinity }} />
                    )}
                  </div>

                  <h3 className={`text-[17px] font-bold tracking-[-0.02em] leading-snug transition-colors duration-300 ${isActive ? "text-[#0a0a0a]" : "text-[#55525B]"}`}>
                    {step.heading}
                  </h3>

                  <AnimatePresence>
                    {isActive && (
                      <motion.p initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:"auto" }}
                        exit={{ opacity:0, height:0 }} transition={{ duration:0.28, ease }}
                        className="text-[13.5px] text-[#55525B] leading-relaxed mt-2 overflow-hidden">
                        {step.body}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  {/* Progress bar */}
                  {isActive && (
                    <div className="mt-4 h-0.5 rounded-full overflow-hidden" style={{ background: "rgba(127,48,217,0.10)" }}>
                      <motion.div key={progressKey} className="h-full rounded-full"
                        style={{ background: "linear-gradient(to right,#366BFF,#7F30D9)" }}
                        initial={{ width:"0%" }} animate={{ width:"100%" }}
                        transition={{ duration: STEP_MS / 1000, ease:"linear" }} />
                    </div>
                  )}
                </motion.button>
              );
            })}

            {/* CTA — sits at bottom of left column on desktop */}
            <motion.div initial={{ opacity:0, y:14 }} animate={inView ? { opacity:1, y:0 } : {}}
              transition={{ duration:0.5, delay:0.5, ease }}
              className="mt-2 flex flex-col gap-2.5">
              <a href="#" className="btn-primary group">
                Deploy Your First AI Agent
                <svg className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <p className="text-[12px] text-[#55525B]/45 text-center">No credit card required · Setup in minutes</p>
            </motion.div>
          </div>

          {/* Right — live product panel */}
          <motion.div initial={{ opacity:0, x:28 }} animate={inView ? { opacity:1, x:0 } : {}}
            transition={{ duration:0.65, delay:0.22, ease }}
            className="relative rounded-[2rem] overflow-hidden"
            style={{
              minHeight: 440,
              background: "linear-gradient(140deg,#fbf8ff 0%,#f0eaff 60%,#eaf2ff 100%)",
              boxShadow: "0 24px 80px -40px rgba(127,48,217,0.20), inset 0 0 0 1.5px rgba(127,48,217,0.10)",
            }}>

            {/* Window chrome */}
            <div className="absolute top-0 left-0 right-0 h-10 flex items-center px-5 gap-2 border-b z-10"
              style={{ borderColor: "rgba(127,48,217,0.08)", background: "rgba(255,255,255,0.50)" }}>
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: "rgba(0,0,0,0.10)" }} />
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: "rgba(0,0,0,0.10)" }} />
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: "rgba(0,0,0,0.10)" }} />
              <span className="mx-auto text-[11px] font-semibold text-[#55525B]/50">
                Odin AI · {STEPS[active].phase}
              </span>
              {/* Step dots */}
              <div className="flex gap-1.5">
                {STEPS.map((_, i) => (
                  <button key={i} onClick={() => goTo(i)}
                    className="h-1.5 rounded-full transition-all duration-300"
                    style={{
                      width: active === i ? 20 : 6,
                      background: active === i ? "#7F30D9" : "rgba(127,48,217,0.20)",
                    }} />
                ))}
              </div>
            </div>

            {/* Panel content */}
            <AnimatePresence mode="wait">
              <motion.div key={active}
                initial={{ opacity:0, y:18 }} animate={{ opacity:1, y:0 }}
                exit={{ opacity:0, y:-14 }}
                transition={{ duration:0.36, ease }}
                className="absolute inset-0 pt-10">
                {(() => { const P = STEPS[active].Panel; return <P active />; })()}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
