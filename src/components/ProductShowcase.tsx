"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { VEXEL_VERTICALS } from "@/lib/vexel-data";
import type { InquiryMode } from "./InquiryModal";

interface ProductShowcaseProps {
  onOpenInquiry?: (
    mode: Exclude<InquiryMode, null>,
    verticalName?: string
  ) => void;
}

const VERTICAL_OPTION_MAP: Record<string, string> = {
  dental: "SmileDesk (Dental)",
  realty: "KeyDesk (Real Estate)",
  aesthetics: "GlowDesk (MedSpa & Salon)",
  legal: "CaseDesk (Legal)",
  agency: "Vexalo Partners (Agency)",
};

export function ProductShowcase({ onOpenInquiry }: ProductShowcaseProps) {
  const handleSelectProduct = (verticalLabel?: string) => {
    if (onOpenInquiry) {
      onOpenInquiry("project", verticalLabel);
    }
  };

  return (
    <section
      id="products"
      className="py-24 sm:py-32 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-slate-400">
              Vexalo Ecosystem
            </p>
            <h2 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              Our Products
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-400 max-w-xl">
              Purpose-built AI platforms developed and maintained by Vexalo AI.
            </p>
          </div>
          <a
            href="#enterprise"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            Deploy Custom AI <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Featured Flagship Card (Full-Width Split Card) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="specular-card mt-12 rounded-3xl bg-[#0B0F17] p-8 sm:p-12 overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] font-medium tracking-widest uppercase text-slate-200">
                FLAGSHIP ECOSYSTEM
              </span>
              <h3 className="mt-5 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Vexalo Desk Suite{" "}
                <span className="font-normal text-slate-400">
                  by Vexalo AI
                </span>
              </h3>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-400 max-w-2xl">
                Our flagship 24/7 autonomous AI reception, qualification, and
                scheduling platforms—purpose-built for Dental Clinics, Real
                Estate, MedSpas, Law Firms, and Marketing Agencies.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleSelectProduct("SmileDesk (Dental)")}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-all hover:bg-slate-200 cursor-pointer"
                >
                  Start 7-Day Deployment →
                </button>
                <span className="text-xs text-slate-400">
                  5 vertical platforms · 7-day custom deployment
                </span>
              </div>
            </div>

            {/* Right Specular Architectural Preview */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-[#05070B] p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-white" />
                    <span className="text-xs font-medium tracking-wide text-slate-200">
                      Vexalo Core Router
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500">
                    v2.4 · ONLINE
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  {VEXEL_VERTICALS.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() =>
                        handleSelectProduct(VERTICAL_OPTION_MAP[v.id])
                      }
                      className="w-full flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 text-xs transition-colors hover:border-white/20 hover:bg-white/[0.05] cursor-pointer text-left"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-medium text-white">
                          {v.name}
                        </span>
                        <span className="hidden sm:inline text-[11px] text-slate-500 truncate">
                          · {v.modules.join(" · ")}
                        </span>
                      </div>
                      <span className="text-slate-400 shrink-0 ml-2">
                        {v.price}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-4 pt-3.5 border-t border-white/[0.08] flex items-center gap-2 text-[11px] text-slate-400">
                  <CheckCircle2 className="h-3.5 w-3.5 text-slate-300 shrink-0" />
                  <span>
                    Autonomous intake, calendar sync &amp; white-label ready
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Vertical Product Suite Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {VEXEL_VERTICALS.map((vertical, idx) => (
            <motion.div
              key={vertical.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <button
                type="button"
                onClick={() =>
                  handleSelectProduct(VERTICAL_OPTION_MAP[vertical.id])
                }
                className="specular-card group flex h-full w-full text-left flex-col justify-between rounded-2xl bg-[#0B0F17] p-7 cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-400">
                      {vertical.industry}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </div>

                  <h4 className="mt-4 text-lg font-semibold tracking-tight text-white">
                    {vertical.name}
                  </h4>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {vertical.modules.map((mod) => (
                      <span
                        key={mod}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] font-medium text-slate-300"
                      >
                        {mod}
                      </span>
                    ))}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {vertical.tagline}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between w-full">
                  <span className="text-xs font-medium text-white">
                    {vertical.price}
                  </span>
                  <span className="text-xs text-slate-400 group-hover:text-slate-200 transition-colors">
                    Deploy Suite →
                  </span>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
