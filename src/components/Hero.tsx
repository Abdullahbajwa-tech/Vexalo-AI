"use client";

import React from "react";
import { motion } from "framer-motion";
import { STUDIO_METRICS } from "@/lib/vexel-data";
import type { InquiryMode } from "./InquiryModal";

interface HeroProps {
  onOpenInquiry: (mode: Exclude<InquiryMode, null>) => void;
}

export function Hero({ onOpenInquiry }: HeroProps) {
  return (
    <section className="relative overflow-hidden pt-24 pb-20 sm:pt-32 sm:pb-28">
      {/* Subtle monochrome specular horizon glow (GPU-friendly radial gradient, no blur pass) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[460px] w-[960px] opacity-80"
        style={{
          background:
            "radial-gradient(ellipse at center top, rgba(226, 232, 240, 0.11) 0%, rgba(148, 163, 184, 0.04) 40%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center"
        >
          {/* Eyebrow Pill */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1 text-xs font-medium tracking-widest uppercase text-slate-300">
            <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
            INTRODUCING VEXALO AI
          </div>

          {/* Main Display Headline */}
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-white max-w-4xl mx-auto text-center leading-[1.05]">
            Building Autonomous AI Systems for Modern Businesses.
          </h1>

          {/* Subheadline */}
          <p className="mt-6 text-lg text-slate-400 max-w-2xl mx-auto text-center leading-relaxed">
            Vexalo AI is an applied AI development studio founded by{" "}
            <span className="text-slate-200 font-medium">
              Muhammed Abdullah Bajwa
            </span>
            , designing specialized voice, chat, and workflow automation
            products across high-value service industries.
          </p>

          {/* Primary CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-black transition-all hover:bg-slate-200 hover:shadow-[0_0_30px_rgba(255,255,255,0.18)]"
            >
              Launch Vexalo Ecosystem ↗
            </a>
            <button
              type="button"
              onClick={() => onOpenInquiry("partner")}
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all hover:border-white/30 hover:bg-white/[0.08] cursor-pointer"
            >
              Partner With Vexalo AI
            </button>
          </div>
        </motion.div>

        {/* Key Studio Metrics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 border-y border-white/[0.08] bg-[#0B0F17]/40"
        >
          <div className="grid grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {STUDIO_METRICS.map((metric) => (
              <div
                key={metric.value}
                className="px-6 py-8 text-center sm:py-10"
              >
                <div className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  {metric.value}
                </div>
                <div className="mt-2 text-sm text-slate-400">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
