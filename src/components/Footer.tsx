"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Logo from "./Logo";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const links = {
  Product: [
    "AI Agents", "Smart Tables", "Knowledge Base",
    "AI Chatbots", "Automations", "Integrations", "Pricing", "Changelog",
  ],
  Solutions: [
    "Sales Automation", "HR Workflows", "Support Agents",
    "Operations", "IT Helpdesk", "Enterprise",
  ],
  Company: [
    "About Us", "Blog", "Careers", "Press", "Partners", "Contact",
  ],
  Resources: [
    "Documentation", "API Reference", "Case Studies",
    "Webinars", "Community", "Status",
  ],
  Legal: [
    "Privacy Policy", "Terms of Service", "Security",
    "Cookie Policy", "GDPR", "DPA",
  ],
};

function SocialIcon({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <a
      href={href}
      className="h-9 w-9 rounded-xl flex items-center justify-center text-white/40 transition-all duration-200 hover:text-white hover:bg-white/08"
      style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.07)" }}
    >
      {children}
    </a>
  );
}

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [email, setEmail] = useState("");

  return (
    <footer
      ref={ref}
      className="w-full bg-[#0a0a0f] text-white pt-20 pb-8 px-4 sm:px-6 lg:px-10 relative overflow-hidden"
    >
      {/* Subtle top glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[300px] w-[800px]"
        style={{ background: "radial-gradient(ellipse at top, rgba(127,48,217,0.10) 0%, transparent 65%)" }}
      />

      <div className="relative mx-auto max-w-[1280px]">

        {/* Top row: brand + newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
          className="flex flex-col lg:flex-row justify-between gap-10 pb-14 border-b border-white/06"
        >
          {/* Brand */}
          <div className="max-w-xs">
            <div className="mb-4">
              <Logo className="h-7 w-auto" variant="light" />
            </div>
            <p className="text-[13.5px] text-white/40 leading-relaxed">
              The AI Workforce Platform. Deploy agents that execute workflows, automate operations, and drive measurable business outcomes.
            </p>

            {/* Social icons */}
            <div className="flex gap-2 mt-5">
              <SocialIcon href="#">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </SocialIcon>
              <SocialIcon href="#">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </SocialIcon>
              <SocialIcon href="#">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </SocialIcon>
            </div>
          </div>

          {/* Newsletter */}
          <div className="max-w-sm w-full">
            <p className="text-[14px] font-bold text-white mb-1">Stay in the loop</p>
            <p className="text-[13px] text-white/40 mb-4">Get AI workforce insights, product updates, and use cases — weekly.</p>
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="flex-1 h-11 rounded-xl bg-white/07 px-4 text-[13.5px] text-white placeholder-white/25 outline-none transition focus:ring-1 focus:ring-[#7F30D9]/40"
                style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.09)" }}
              />
              <button
                className="h-11 px-5 rounded-xl text-[13px] font-bold text-white transition-all duration-200 hover:opacity-90 shrink-0"
                style={{ background: "linear-gradient(135deg, #366BFF, #7F30D9)" }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </motion.div>

        {/* Link columns */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.12, ease }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 py-14 border-b border-white/06"
        >
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/35 mb-4">
                {category}
              </p>
              <ul className="flex flex-col gap-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-[13.5px] text-white/45 transition-colors duration-150 hover:text-white/80"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-8"
        >
          <p className="text-[12.5px] text-white/25">
            © 2026 One Realm, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-[12px] text-white/30">All systems operational</span>
          </div>
        </motion.div>

      </div>
    </footer>
  );
}
