"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Logo from "./Logo";

const navLinks = [
  { label: "Product",   href: "#" },
  { label: "Solutions", href: "#" },
  { label: "Pricing",   href: "#" },
  { label: "Resources", href: "#" },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [visible, setVisible]     = useState(true);
  const [lastY, setLastY]         = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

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

        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Logo className="h-7 w-auto" priority />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-4 py-2 rounded-lg text-sm font-medium text-[#55525B] hover:text-[#171A1F] hover:bg-white/60 transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#"
            className="px-4 py-2 text-sm font-medium text-[#55525B] hover:text-[#171A1F] transition-colors duration-200"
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

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg text-[#171A1F] hover:bg-white/60 transition"
          aria-label="Toggle menu"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden navbar-surface border-t border-[rgba(127,48,217,0.06)]"
          >
            <div className="px-5 py-5 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#55525B] hover:text-[#171A1F] hover:bg-white/60 transition"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 pt-3 border-t border-[rgba(127,48,217,0.06)] flex flex-col gap-2">
                <a href="#" className="px-3 py-2.5 text-sm font-medium text-[#55525B]">Login</a>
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
