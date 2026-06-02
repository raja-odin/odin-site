"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { faqNew2Content } from "@/data/faq-new-2";
import { usePrefersReducedMotion } from "@/components/faq-new-2/utils";

export default function StickyCtaBar() {
  const { stickyCta } = faqNew2Content;
  const reduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem(stickyCta.storageKey) === "true") {
      setDismissed(true);
      return;
    }
    setDismissed(false);

    const onScroll = () => {
      const half = document.documentElement.scrollHeight * 0.5;
      setVisible(window.scrollY >= half - window.innerHeight * 0.5);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [stickyCta.storageKey]);

  const dismiss = () => {
    sessionStorage.setItem(stickyCta.storageKey, "true");
    setDismissed(true);
  };

  if (dismissed || !visible) return null;

  return (
    <div
      id="faq-sticky-cta"
      role="complementary"
      aria-label="Call to action"
      className="fixed bottom-0 left-0 right-0 z-40 px-4 py-3 sm:px-6"
      style={{
        background: "linear-gradient(135deg, #171A1F 0%, #262626 100%)",
        transform: visible ? "translateY(0)" : "translateY(100%)",
        transition: reduced ? "none" : "transform 300ms ease-out",
      }}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4">
        <p className="hidden text-[14px] font-medium text-white/90 sm:block">{stickyCta.text}</p>
        <span className="hidden text-white/40 sm:inline" aria-hidden>
          →
        </span>
        <a
          href={stickyCta.href}
          className="btn-primary h-11 flex-1 text-[13px] sm:flex-none sm:min-w-[240px]"
        >
          <span className="sm:hidden">{stickyCta.mobileText}</span>
          <span className="hidden sm:inline">{stickyCta.button}</span>
        </a>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss"
          title="Dismiss"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
