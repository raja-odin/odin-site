"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const innerTools = [
  { name: "Slack",       abbr: "Sl", color: "#4A154B" },
  { name: "Gmail",       abbr: "Gm", color: "#EA4335" },
  { name: "WhatsApp",    abbr: "WA", color: "#25D366" },
  { name: "HubSpot",     abbr: "Hs", color: "#FF7A59" },
  { name: "Salesforce",  abbr: "Sf", color: "#00A1E0" },
  { name: "Sheets",      abbr: "Sh", color: "#0F9D58" },
];

const outerTools = [
  { name: "Zapier",   abbr: "Zp", color: "#FF4A00" },
  { name: "Notion",   abbr: "No", color: "#000000" },
  { name: "Jira",     abbr: "Ji", color: "#0052CC" },
  { name: "Stripe",   abbr: "St", color: "#635BFF" },
  { name: "Zendesk",  abbr: "Zd", color: "#03363D" },
  { name: "MS Teams", abbr: "Te", color: "#464EB8" },
  { name: "Asana",    abbr: "As", color: "#FC636B" },
  { name: "Airtable", abbr: "At", color: "#18BFFF" },
];

interface ToolItem {
  name: string;
  abbr: string;
  color: string;
}

function OrbitRing({
  tools,
  radius,
  duration,
  clockwise = true,
  iconSize = 40,
}: {
  tools: ToolItem[];
  radius: number;
  duration: number;
  clockwise?: boolean;
  iconSize?: number;
}) {
  const half = iconSize / 2;
  return (
    <motion.div
      className="absolute top-1/2 left-1/2 rounded-full border border-dashed"
      style={{
        width: radius * 2,
        height: radius * 2,
        marginLeft: -radius,
        marginTop: -radius,
        borderColor: "rgba(127,48,217,0.14)",
      }}
      animate={{ rotate: clockwise ? 360 : -360 }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
    >
      {tools.map((tool, i) => {
        const angle = (i / tools.length) * 2 * Math.PI - Math.PI / 2;
        const x = Math.cos(angle) * radius + radius;
        const y = Math.sin(angle) * radius + radius;
        return (
          <motion.div
            key={tool.name}
            className="absolute"
            style={{ left: x - half, top: y - half }}
            animate={{ rotate: clockwise ? -360 : 360 }}
            transition={{ duration, repeat: Infinity, ease: "linear" }}
            title={tool.name}
          >
            <div
              className="flex items-center justify-center rounded-xl text-[10px] font-black text-white shadow-md"
              style={{
                width: iconSize,
                height: iconSize,
                background: tool.color,
              }}
            >
              {tool.abbr}
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

export default function Integrations() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="w-full py-[120px] px-4 sm:px-6 lg:px-10 overflow-hidden"
      style={{ background: "#edf6ff" }}
    >
      <div className="mx-auto max-w-[1280px]">

        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label mb-5"
          >
            Integrations
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.62, delay: 0.08, ease }}
            className="text-[clamp(2rem,4vw,48px)] font-bold tracking-[-0.03em] leading-[1.07] text-[#0a0a0a]"
          >
            Connects with everything{" "}
            <span className="gradient-text">your team already uses</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.16, ease }}
            className="mt-4 text-[17px] text-[#55525B] leading-relaxed"
          >
            140+ native integrations. No middleware. No engineering sprints. Connect in minutes.
          </motion.p>
        </div>

        {/* Orbital diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="relative mx-auto"
          style={{ width: 560, height: 560, maxWidth: "100%" }}
        >
          {/* Outer orbit */}
          <OrbitRing tools={outerTools} radius={250} duration={40} clockwise={false} iconSize={38} />

          {/* Inner orbit */}
          <OrbitRing tools={innerTools} radius={155} duration={24} clockwise={true} iconSize={42} />

          {/* Center ODIN node */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="relative">
              <div
                className="orbit-pulse h-20 w-20 rounded-2xl flex items-center justify-center text-white text-2xl font-black"
                style={{ background: "linear-gradient(135deg, #366BFF, #6A4DE9, #7F30D9)", boxShadow: "0 12px 40px -12px rgba(127,48,217,0.55)" }}
              >
                O
              </div>
              {/* Glow */}
              <div
                className="absolute inset-0 rounded-2xl blur-2xl scale-150 opacity-40"
                style={{ background: "linear-gradient(135deg, #366BFF, #7F30D9)" }}
              />
            </div>
          </div>
        </motion.div>

        {/* Bottom stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.45, ease }}
          className="mt-12 flex flex-col items-center gap-5"
        >
          <div className="flex flex-wrap justify-center gap-3">
            {["140+ Integrations", "No-code setup", "Real-time sync", "Enterprise APIs"].map((item) => (
              <span
                key={item}
                className="rounded-full px-4 py-2 text-[13px] font-semibold text-[#55525B]"
                style={{ background: "rgba(255,255,255,0.8)", boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.10)" }}
              >
                {item}
              </span>
            ))}
          </div>
          <a href="#" className="btn-primary group min-w-[220px] mt-2">
            Browse All Integrations
            <svg className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </motion.div>

      </div>
    </section>
  );
}
