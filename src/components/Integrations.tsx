"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BrandLogoFrame, BrandName, OdinCoreTile } from "./BrandIcons";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const innerTools: ToolItem[] = [
  { name: "slack" },
  { name: "gmail" },
  { name: "whatsapp" },
  { name: "hubspot" },
  { name: "salesforce" },
  { name: "sheets" },
];

const outerTools: ToolItem[] = [
  { name: "zapier" },
  { name: "notion" },
  { name: "jira" },
  { name: "stripe" },
  { name: "zoom" },
  { name: "microsoft-teams" },
  { name: "shopify" },
  { name: "airtable" },
];

interface ToolItem {
  name: BrandName;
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
            whileHover={{ scale: 1.08 }}
            title={tool.name}
          >
            <BrandLogoFrame name={tool.name} size={iconSize} />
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
            className="type-section-title text-[#171A1F]"
          >
            Connects with everything{" "}
            <span className="gradient-text">your team already uses</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.16, ease }}
            className="mt-4 type-section-copy"
          >
            200+ native integrations. No middleware. No engineering sprints. Connect in minutes.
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
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.55, delay: 0.32, ease }}
            >
              <OdinCoreTile size={80} logoClassName="h-11 w-11" />
            </motion.div>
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
            {["200+ Integrations", "No-code setup", "Real-time sync", "Enterprise APIs"].map((item) => (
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
