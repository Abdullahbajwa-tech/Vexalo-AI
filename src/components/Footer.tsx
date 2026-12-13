import React from "react";
import Link from "next/link";
import { FOOTER_LINKS } from "@/lib/vexel-data";
import { VexelLogo } from "./VexelLogo";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#05070B] py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
        <div>
          <Link href="/" className="inline-block">
            <VexelLogo size={26} />
          </Link>
          <p className="mt-3 text-xs text-slate-500">
            © 2026 Vexalo AI. Founded &amp; managed by Muhammed Abdullah Bajwa.
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-7 gap-y-3"
        >
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-slate-400 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
