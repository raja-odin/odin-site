"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import Logo from "./Logo";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

type FooterLink = { label: string; href: string };

const links: Record<string, FooterLink[]> = {
  Features: [
    { label: "On Premise", href: "#" },
    { label: "Chat Support", href: "#" },
    { label: "Automator", href: "#" },
    { label: "Agents", href: "#" },
    { label: "AI Notetaker", href: "#" },
    { label: "Knowledge Base", href: "#" },
    { label: "Chatbot Builder", href: "#" },
    { label: "Conversational AI", href: "#" },
  ],
  Resources: [
    { label: "Blog", href: "#" },
    { label: "Case Studies", href: "#" },
    { label: "Guides", href: "#" },
    { label: "APIs", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "Partners", href: "#" },
    { label: "Updates", href: "#" },
    { label: "FAQ", href: "/faq" },
    { label: "FAQ New", href: "/faq-new" },
    { label: "FAQ New 2", href: "/faq-new-2" },
    { label: "Benchmarking", href: "/competitive-benchmarking" },
  ],
  Alternatives: [
    { label: "UiPath Alternative", href: "/alternatives/uipath" },
    { label: "Zapier Alternative", href: "/alternatives/zapier" },
  ],
  Company: [
    { label: "Home", href: "/" },
    { label: "Contact Us", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "Careers", href: "#" },
    { label: "DPA", href: "#" },
  ],
};

const social = [
  {
    label: "X",
    icon: (
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    ),
  },
  {
    label: "Instagram",
    icon: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="3.6" />
        <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    label: "Facebook",
    icon: (
      <path d="M14 8.4V6.9c0-.7.4-1.1 1.2-1.1h1.6V3.2c-.8-.1-1.6-.2-2.4-.2-2.5 0-4.1 1.5-4.1 4.1v1.3H7.6v3h2.7V21H14v-9.6h2.6l.4-3H14Z" />
    ),
  },
  {
    label: "LinkedIn",
    icon: (
      <path d="M5.5 8.6H9V20H5.5V8.6ZM7.2 3.1a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM11.2 8.6h3.3v1.5h.1c.5-.9 1.6-1.8 3.3-1.8 3.5 0 4.1 2.3 4.1 5.3V20h-3.5v-5.7c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V20h-3.5V8.6Z" />
    ),
  },
  {
    label: "TikTok",
    icon: (
      <path d="M15.9 3.2c.3 2.2 1.6 3.5 3.8 3.7v3.1a7.1 7.1 0 0 1-3.7-1.1v5.9c0 3-2 5.2-5.1 5.2-2.8 0-4.8-1.9-4.8-4.5 0-2.9 2.4-4.8 5.5-4.5v3.1c-1.4-.2-2.3.4-2.3 1.4 0 .9.7 1.5 1.7 1.5 1.2 0 1.8-.7 1.8-2V3.2h3.1Z" />
    ),
  },
];

function UtilityLink({
  children,
  icon,
}: {
  children: React.ReactNode;
  icon: React.ReactNode;
}) {
  return (
    <a
      href="#"
      className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-[12px] font-medium text-[#55525B] transition-colors duration-200 hover:text-[#7F30D9]"
    >
      <span className="text-[#7F30D9]/70">{icon}</span>
      {children}
    </a>
  );
}

function SocialIcon({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-xl text-[#55525B]/70 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#7F30D9]"
      style={{ boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.10), 0 8px 24px -20px rgba(15,23,42,0.24)" }}
    >
      <svg
        className="h-4 w-4"
        fill="currentColor"
        viewBox="0 0 24 24"
        stroke={label === "Instagram" ? "currentColor" : "none"}
        strokeWidth={label === "Instagram" ? 1.7 : undefined}
      >
        {children}
      </svg>
    </a>
  );
}

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <footer
      ref={ref}
      className="relative w-full overflow-hidden px-4 pt-[90px] pb-12 sm:px-6 lg:px-10"
      style={{
        background:
          "linear-gradient(180deg, #ffffff 0%, #fbf8ff 46%, #f8fafc 100%)",
      }}
    >
      <div
        className="pointer-events-none absolute left-1/2 top-16 h-[360px] w-[760px] -translate-x-1/2 rounded-full opacity-70 blur-[110px]"
        style={{ background: "radial-gradient(circle, rgba(127,48,217,0.10) 0%, rgba(54,107,255,0.05) 42%, transparent 70%)" }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1280px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease }}
          className="grid gap-12 lg:grid-cols-[minmax(260px,360px)_1fr] lg:gap-20"
        >
          <div className="flex flex-col items-start">
            <Logo className="h-7 w-auto" />

            <a href="#" className="btn-primary mt-7 h-11 rounded-full px-7 text-[13px]">
              Sign up to get started
            </a>

            <div className="mt-4 flex flex-wrap gap-1.5">
              <UtilityLink
                icon={
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.5v11M5 8.5c2.8 0 4.9.5 7 2 2.1-1.5 4.2-2 7-2v10c-2.8 0-4.9.5-7 2-2.1-1.5-4.2-2-7-2v-10Z" />
                  </svg>
                }
              >
                Learnhub
              </UtilityLink>
              <UtilityLink
                icon={
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 13.5v-3a6 6 0 0 0-12 0v3m2 0H6.8A1.8 1.8 0 0 0 5 15.3v1.4c0 1 .8 1.8 1.8 1.8H8v-5Zm8 0h1.2c1 0 1.8.8 1.8 1.8v1.4c0 1-.8 1.8-1.8 1.8H16v-5Zm0 5c0 1.1-.9 2-2 2h-2" />
                  </svg>
                }
              >
                Support
              </UtilityLink>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
            {Object.entries(links).map(([category, items], colIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.1 + colIndex * 0.06, ease }}
              >
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171A1F]">
                {category}
              </p>
                <ul className="flex flex-col gap-3">
                  {items.map((item) => (
                    <li key={item.label}>
                      {item.href.startsWith("/") ? (
                        <Link
                          href={item.href}
                          className="group relative text-[13.5px] font-medium text-[#55525B] transition-colors duration-200 hover:text-[#7F30D9]"
                        >
                          {item.label}
                          <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#7F30D9]/55 transition-all duration-200 group-hover:w-full" />
                        </Link>
                      ) : (
                        <a
                          href={item.href}
                          className="group relative text-[13.5px] font-medium text-[#55525B] transition-colors duration-200 hover:text-[#7F30D9]"
                        >
                          {item.label}
                          <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#7F30D9]/55 transition-all duration-200 group-hover:w-full" />
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-[rgba(15,23,42,0.10)] pt-8 sm:flex-row"
        >
          <p className="text-[12.5px] font-medium text-[#55525B]/75">
            © 2026 ODIN AI. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            {social.map((item) => (
              <SocialIcon key={item.label} label={item.label}>
                {item.icon}
              </SocialIcon>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
