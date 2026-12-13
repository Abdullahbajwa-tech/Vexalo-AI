"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/vexel-data";
import { VexelLogo } from "./VexelLogo";
import type { InquiryMode } from "./InquiryModal";

interface NavbarProps {
  onOpenInquiry: (mode: Exclude<InquiryMode, null>) => void;
}

export function Navbar({ onOpenInquiry }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#05070B]/80 backdrop-blur-xl border-b border-white/[0.08]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Left: Vexel AI Logo */}
        <Link href="/" className="focus:outline-none">
          <VexelLogo />
        </Link>

        {/* Center Links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate-400 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-5">
          <button
            type="button"
            onClick={() => onOpenInquiry("call")}
            className="text-sm font-medium text-slate-300 transition-colors hover:text-white cursor-pointer"
          >
            Book a Call
          </button>
          <a
            href="#products"
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition-all hover:bg-slate-200"
          >
            Explore Products →
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          className="md:hidden rounded-lg border border-white/10 p-2 text-slate-300 hover:text-white"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#05070B]/95 backdrop-blur-xl px-6 py-5 space-y-4">
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-slate-300 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="pt-3 border-t border-white/[0.08] flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenInquiry("call");
              }}
              className="w-full rounded-full border border-white/15 py-2.5 text-sm font-medium text-white"
            >
              Book a Call
            </button>
            <a
              href="#products"
              onClick={() => setMobileOpen(false)}
              className="w-full rounded-full bg-white py-2.5 text-center text-sm font-medium text-black"
            >
              Explore Products →
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
