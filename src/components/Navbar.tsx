"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const navLinks = [
  { label: "Product", href: "#" },
  { label: "Solutions", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Resources", href: "#" },
];

const alternativeLinks = [
  {
    label: "UiPath",
    description: "The turnkey UiPath alternative.",
    href: "/alternatives/uipath",
  },
  {
    label: "Zapier",
    description: "Beyond if-this-then-that links.",
    href: "/alternatives/zapier",
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastY, setLastY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [alternativesOpen, setAlternativesOpen] = useState(false);
  const [mobileAlternativesOpen, setMobileAlternativesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isAlternativesActive = pathname.startsWith("/alternatives");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setVisible(y < lastY || y < 80);
      setLastY(y);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [lastY]);

  useEffect(() => {
    setMobileOpen(false);
    setAlternativesOpen(false);
    setMobileAlternativesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setAlternativesOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  return (
    <motion.header
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: visible ? 0 : -72, opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.32, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-shadow duration-300 ${
        scrolled ? "navbar-surface shadow-[0_1px_24px_-8px_rgba(127,48,217,0.1)]" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <Link href="/" className="flex shrink-0 items-center">
          <Logo className="h-7 w-auto" priority />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-lg px-4 py-2 text-sm font-medium text-[#55525B] transition-all duration-200 hover:bg-white/60 hover:text-[#171A1F]"
            >
              {link.label}
            </a>
          ))}

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setAlternativesOpen((open) => !open)}
              aria-expanded={alternativesOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
                isAlternativesActive || alternativesOpen
                  ? "bg-white/70 text-[#7F30D9]"
                  : "text-[#55525B] hover:bg-white/60 hover:text-[#171A1F]"
              }`}
            >
              Alternatives
              <svg
                className={`h-4 w-4 transition-transform ${alternativesOpen ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <AnimatePresence>
              {alternativesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-[calc(100%+8px)] z-50 w-[280px] overflow-hidden rounded-2xl border border-[rgba(127,48,217,0.1)] bg-white p-2 shadow-[0_24px_60px_-24px_rgba(127,48,217,0.35)]"
                >
                  {alternativeLinks.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`block rounded-xl px-4 py-3 transition-colors ${
                          active
                            ? "bg-[#f7f3ff] text-[#7F30D9]"
                            : "hover:bg-[#faf8ff] text-[#171A1F]"
                        }`}
                      >
                        <span className="block text-sm font-semibold">{item.label}</span>
                        <span className="mt-0.5 block text-[12px] font-medium text-[#55525B]">
                          {item.description}
                        </span>
                      </Link>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#"
            className="px-4 py-2 text-sm font-medium text-[#55525B] transition-colors duration-200 hover:text-[#171A1F]"
          >
            Login
          </a>
          <a
            href="#"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl px-5 text-sm font-semibold tracking-[-0.01em] text-white transition hover:opacity-90"
            style={{
              background: "linear-gradient(to bottom right, #366BFF, #4F7AFF)",
              boxShadow: "0 4px 14px -4px rgba(127,48,217,0.35)",
            }}
          >
            Sign Up
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-[#171A1F] transition hover:bg-white/60 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="navbar-surface border-t border-[rgba(127,48,217,0.06)] md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-5">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#55525B] transition hover:bg-white/60 hover:text-[#171A1F]"
                >
                  {link.label}
                </a>
              ))}

              <button
                type="button"
                onClick={() => setMobileAlternativesOpen((open) => !open)}
                className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isAlternativesActive
                    ? "bg-[#f7f3ff] text-[#7F30D9]"
                    : "text-[#55525B] hover:bg-white/60 hover:text-[#171A1F]"
                }`}
                aria-expanded={mobileAlternativesOpen}
              >
                Alternatives
                <svg
                  className={`h-4 w-4 transition-transform ${mobileAlternativesOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <AnimatePresence>
                {mobileAlternativesOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="ml-2 flex flex-col gap-1 overflow-hidden border-l-2 border-[rgba(127,48,217,0.15)] pl-3"
                  >
                    {alternativeLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`rounded-lg px-3 py-2.5 transition ${
                          pathname === item.href
                            ? "bg-[#f7f3ff] text-[#7F30D9]"
                            : "text-[#55525B] hover:bg-white/60"
                        }`}
                      >
                        <span className="block text-sm font-semibold text-[#171A1F]">{item.label}</span>
                        <span className="mt-0.5 block text-[12px] font-medium">{item.description}</span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-3 flex flex-col gap-2 border-t border-[rgba(127,48,217,0.06)] pt-3">
                <a href="#" className="px-3 py-2.5 text-sm font-medium text-[#55525B]">
                  Login
                </a>
                <a
                  href="#"
                  className="flex h-10 items-center justify-center rounded-xl text-sm font-semibold tracking-[-0.01em] text-white"
                  style={{ background: "linear-gradient(to right, #366BFF, #6A4DE9, #7F30D9)" }}
                >
                  Sign Up
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
