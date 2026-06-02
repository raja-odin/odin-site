"use client";

import Link from "next/link";
import Logo from "./Logo";

export default function OnePagerNavbar() {
  return (
    <header className="one-pager-nav navbar-surface sticky top-0 z-40 print:static print:border-b print:border-neutral-200 print:bg-white">
      <div className="mx-auto flex h-[60px] max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Odin AI home">
          <Logo className="h-6 w-auto sm:h-7" priority />
        </Link>
        <div className="flex items-center gap-3 print:hidden">
          <Link
            href="/"
            className="text-sm font-medium text-[var(--odin-text-muted)] transition-colors hover:text-[var(--odin-text)]"
          >
            Home
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-9 items-center justify-center rounded-xl border border-[rgba(127,48,217,0.25)] bg-white px-4 text-sm font-semibold tracking-[-0.01em] text-[var(--odin-purple)] shadow-[var(--shadow-badge)] transition hover:bg-[var(--bg-lavender)]"
          >
            Print / Save PDF
          </button>
        </div>
      </div>
    </header>
  );
}
