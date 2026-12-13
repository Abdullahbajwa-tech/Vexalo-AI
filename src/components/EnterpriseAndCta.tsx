"use client";

import React from "react";
import { motion } from "framer-motion";
import type { InquiryMode } from "./InquiryModal";

interface EnterpriseAndCtaProps {
  onOpenInquiry: (mode: Exclude<InquiryMode, null>) => void;
}

export function EnterpriseAndCta({ onOpenInquiry }: EnterpriseAndCtaProps) {
  return (
    <section
      id="enterprise"
      className="py-24 sm:py-32 border-t border-white/[0.08]"
    >
      <div id="about" className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-10 sm:p-14 text-center"
        >
          <p className="text-xs font-medium tracking-widest uppercase text-slate-400">
            Enterprise & Partnerships
          </p>
          <h2 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-tight text-white max-w-3xl mx-auto">
            Ready to Deploy Custom AI Across Your Business?
          </h2>
          <p className="mt-5 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Work directly with Vexalo AI to launch a tailored AI system in 7
            days—or partner with us as a white-label or commission partner.
          </p>
          <p className="mt-3 text-xs tracking-wide text-slate-400">
            Founded &amp; led by{" "}
            <span className="text-white font-medium">
              Muhammed Abdullah Bajwa
            </span>
            .
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenInquiry("project")}
              className="w-full sm:w-auto rounded-full bg-white px-7 py-3.5 text-sm font-medium text-black transition-all hover:bg-slate-200 cursor-pointer"
            >
              Start a Project
            </button>
            <button
              type="button"
              onClick={() => onOpenInquiry("partner")}
              className="w-full sm:w-auto rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-medium text-white transition-all hover:border-white/30 hover:bg-white/[0.08] cursor-pointer"
            >
              Become a Partner
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
