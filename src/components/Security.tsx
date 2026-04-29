"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const features = [
  {
    title: "Role-based access control",
    desc: "Granular permissions for every user, agent, and integration across your workspace.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
      </svg>
    ),
  },
  {
    title: "End-to-end encryption",
    desc: "All data in transit and at rest is encrypted using AES-256 and TLS 1.3.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
  {
    title: "SOC 2 Type II compliant",
    desc: "Independently audited security controls you can trust for enterprise deployments.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "Full audit logs",
    desc: "Every agent action, data access, and workflow execution is logged and traceable.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
  },
  {
    title: "Cloud & on-prem deployment",
    desc: "Deploy in your own cloud environment or on-premises for full data sovereignty.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
  },
  {
    title: "API-first architecture",
    desc: "Full REST and webhook API access. Integrate Odin into any existing security stack.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
];

const trustBadges = ["SOC 2 Type II", "GDPR Ready", "HIPAA Compatible", "ISO 27001"];

export default function Security() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="w-full py-[120px] px-4 sm:px-6 lg:px-10"
      style={{ background: "#f7f3ff" }}
    >
      <div className="mx-auto max-w-[1280px]">

        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label mb-5"
          >
            Enterprise Ready
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.62, delay: 0.08, ease }}
            className="type-section-title text-[#171A1F]"
          >
            Built for{" "}
            <span className="gradient-text">security-conscious</span>{" "}
            organizations
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.16, ease }}
            className="mt-4 type-section-copy"
          >
            Enterprise-grade infrastructure your security team can verify, control, and trust from day one.
          </motion.p>
        </div>

        {/* Layout: trust side + features grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6">

          {/* Left: shield + badges */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1, ease }}
            className="rounded-[2rem] p-8 flex flex-col gap-6"
            style={{
              background: "linear-gradient(135deg, #fbf8ff, #eee7ff)",
              boxShadow: "0 10px 28px -28px rgba(127,48,217,0.22), inset 0 0 0 1px rgba(127,48,217,0.10)",
            }}
          >
            {/* Shield icon */}
            <div className="self-center">
              <div
                className="h-20 w-20 rounded-2xl flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #7F30D9, #366BFF)",
                  boxShadow: "0 16px 48px -16px rgba(127,48,217,0.50)",
                }}
              >
                <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
            </div>

            <div className="text-center">
              <h3 className="type-card-title">Security-first by design</h3>
              <p className="mt-2 type-card-copy">
                Built from the ground up for enterprises that can&apos;t afford to compromise on security or compliance.
              </p>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-2.5">
              {trustBadges.map((badge) => (
                <div
                  key={badge}
                  className="flex items-center gap-2 rounded-xl px-3 py-2.5 bg-white"
                  style={{ boxShadow: "inset 0 0 0 1px rgba(127,48,217,0.10)" }}
                >
                  <div className="h-5 w-5 rounded-full bg-[#7F30D9]/10 flex items-center justify-center shrink-0">
                    <svg className="h-3 w-3 text-[#7F30D9]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-[12px] font-semibold text-[#171A1F]">{badge}</span>
                </div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.28, ease }}
              whileHover={{ y: -3, scale: 1.01 }}
              className="mx-auto mt-1 flex w-full max-w-[284px] items-center justify-center rounded-2xl bg-white px-6 py-4"
              style={{
                boxShadow:
                  "0 18px 44px -32px rgba(127,48,217,0.38), inset 0 0 0 1px rgba(127,48,217,0.12)",
              }}
            >
              <Image
                src="https://framerusercontent.com/images/zV2O5s9nfQX5mpCcJ2GdDEIgRuo.svg?width=320&height=48"
                alt="Security and compliance trust certifications"
                width={320}
                height={48}
                className="h-auto w-full max-w-[240px]"
                unoptimized
              />
            </motion.div>
          </motion.div>

          {/* Right: feature cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease }}
                whileHover={{ y: -4, transition: { duration: 0.22 } }}
                className="group flex items-start gap-4 rounded-2xl bg-white p-5"
                style={{
                  boxShadow: "0 10px 28px -28px rgba(23,26,31,0.3), inset 0 0 0 1px rgba(127,48,217,0.07)",
                }}
              >
                <div
                  className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0 text-[#7F30D9] transition-colors duration-200 group-hover:bg-[#7F30D9] group-hover:text-white"
                  style={{ background: "rgba(127,48,217,0.08)" }}
                >
                  {f.icon}
                </div>
                <div>
                  <p className="text-[14px] font-semibold leading-snug text-[#171A1F]">{f.title}</p>
                  <p className="mt-1 text-[13px] font-medium leading-snug text-[#55525B]">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
