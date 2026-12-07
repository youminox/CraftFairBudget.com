"use client";

import Link from "next/link";
import { useState } from "react";
import { openChat } from "@/lib/chat-constants";
import { SITE_NAME } from "@/lib/site";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e5dfd3] bg-[#faf8f4]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#173a2c] text-sm font-bold text-[#faf8f4]">
            CF
          </span>
          <div>
            <span className="font-display text-lg font-bold tracking-tight text-[#171a1c]">
              {SITE_NAME}
            </span>
            <span className="hidden text-[11px] font-medium uppercase tracking-wider text-[#52595f] sm:block">
              US Craft Fair Profit &amp; Booth Gear
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-[#171a1c] md:flex">
          <Link href="/calculator/" className="hover:text-[#c85a2b] transition-colors">
            Calculator
          </Link>
          <Link href="/gear/" className="hover:text-[#c85a2b] transition-colors">
            Booth Gear Reviews
          </Link>
          <Link href="/guides/" className="hover:text-[#c85a2b] transition-colors">
            Vendor Guides
          </Link>
          <Link href="/category/canopy-tents/" className="hover:text-[#c85a2b] transition-colors">
            Canopies
          </Link>
          <Link href="/category/folding-tables/" className="hover:text-[#c85a2b] transition-colors">
            Tables
          </Link>
          <button
            type="button"
            onClick={() => openChat("Can you help me evaluate a craft fair booth fee?")}
            className="rounded-full bg-[#173a2c] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0f291e] transition-colors cursor-pointer"
          >
            Ask Booth Advisor
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="rounded-lg border border-[#e5dfd3] p-2 text-[#171a1c] md:hidden"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#e5dfd3] bg-[#faf8f4] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium">
            <Link href="/calculator/" onClick={() => setMenuOpen(false)}>
              Break-Even Calculator
            </Link>
            <Link href="/gear/" onClick={() => setMenuOpen(false)}>
              Booth Gear Reviews
            </Link>
            <Link href="/guides/" onClick={() => setMenuOpen(false)}>
              Vendor Guides
            </Link>
            <Link href="/category/canopy-tents/" onClick={() => setMenuOpen(false)}>
              Canopy Tents
            </Link>
            <Link href="/category/folding-tables/" onClick={() => setMenuOpen(false)}>
              Folding Tables
            </Link>
            <Link href="/category/display-stands/" onClick={() => setMenuOpen(false)}>
              Display Risers
            </Link>
            <Link href="/category/transport-carts/" onClick={() => setMenuOpen(false)}>
              Transport Wagons
            </Link>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openChat("Can you help me evaluate a craft fair booth fee?");
              }}
              className="mt-1 rounded-full bg-[#173a2c] px-4 py-2.5 text-center text-xs font-semibold text-white"
            >
              Ask Booth Advisor
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
