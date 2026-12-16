"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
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
            Enterprise &amp; Partnerships
          </p>
          <h2 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-tight text-white max-w-3xl mx-auto">
            Ready to Deploy Custom AI Across Your Business?
          </h2>
          <p className="mt-5 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Work directly with Vexalo AI to launch a tailored AI system in 7
            days—or partner with us as a white-label or commission partner.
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

          {/* Executive Founder Attribution */}
          <div className="mt-12 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="inline-flex items-center gap-3.5 rounded-full border border-white/10 bg-[#0B0F17] py-1.5 pl-1.5 pr-5">
              <Image
                src="/muhammed-abdullah-bajwa.jpg"
                alt="Muhammed Abdullah Bajwa — Founder of Vexalo AI"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover border border-white/15"
              />
              <div className="text-left">
                <div className="text-sm font-medium text-white">
                  Muhammed Abdullah Bajwa
                </div>
                <div className="text-xs text-slate-400">
                  Founder, Vexalo AI
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-400">
              <a
                href="https://www.linkedin.com/in/abdullah-bajwa-dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 transition-colors hover:border-white/25 hover:text-white"
              >
                LinkedIn <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href="https://github.com/Abdullahbajwa-tech"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 transition-colors hover:border-white/25 hover:text-white"
              >
                GitHub <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
