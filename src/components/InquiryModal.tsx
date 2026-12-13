"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Check, ArrowRight } from "lucide-react";

export type InquiryMode = "call" | "project" | "partner" | null;

interface InquiryModalProps {
  mode: InquiryMode;
  onClose: () => void;
  defaultVertical?: string;
}

const MODE_COPY: Record<
  Exclude<InquiryMode, null>,
  { eyebrow: string; title: string; subtitle: string; submitLabel: string }
> = {
  call: {
    eyebrow: "EXECUTIVE BRIEFING",
    title: "Book a Strategy Call",
    subtitle:
      "Speak directly with Vexalo AI engineering to scope your autonomous voice, chat, or scheduling deployment.",
    submitLabel: "Request Briefing",
  },
  project: {
    eyebrow: "7-DAY DEPLOYMENT",
    title: "Start a Custom AI Project",
    subtitle:
      "Share your industry and current workflow bottlenecks. We deliver a production-ready AI system in 7 days.",
    submitLabel: "Submit Project Scope",
  },
  partner: {
    eyebrow: "PARTNER PROGRAM",
    title: "Partner With Vexalo AI",
    subtitle:
      "Launch WhiteDesk & Resell infrastructure for your agency clients or join Vexalo Partners with dedicated engineering support.",
    submitLabel: "Apply for Partnership",
  },
};

export function InquiryModal({
  mode,
  onClose,
  defaultVertical = "SmileDesk (Dental)",
}: InquiryModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [vertical, setVertical] = useState(defaultVertical);
  const [notes, setNotes] = useState("");

  if (!mode) return null;

  const copy = MODE_COPY[mode];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setCompany("");
    setNotes("");
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
        onClick={handleClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-lg rounded-2xl border border-white/10 bg-[#0B0F17] p-6 sm:p-8 shadow-2xl"
        >
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="absolute right-5 top-5 rounded-full border border-white/10 p-2 text-slate-400 transition-colors hover:border-white/25 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>

          {!submitted ? (
            <>
              <div className="mb-6">
                <span className="inline-block rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-[11px] font-medium tracking-widest uppercase text-slate-300">
                  {copy.eyebrow}
                </span>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">
                  {copy.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {copy.subtitle}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="w-full rounded-xl border border-white/10 bg-[#05070B] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-white/30 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Work Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full rounded-xl border border-white/10 bg-[#05070B] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-white/30 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Organization
                    </label>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Meridian Dental Group"
                      className="w-full rounded-xl border border-white/10 bg-[#05070B] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-white/30 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Primary Product / Vertical
                    </label>
                    <select
                      value={vertical}
                      onChange={(e) => setVertical(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-[#05070B] px-3.5 py-2.5 text-sm text-white focus:border-white/30 focus:outline-none"
                    >
                      <option value="SmileDesk (Dental)">
                        SmileDesk · ChairFill · Recall AI (Dental)
                      </option>
                      <option value="KeyDesk (Real Estate)">
                        KeyDesk · LeadKey · Showing AI (Real Estate)
                      </option>
                      <option value="GlowDesk (MedSpa & Salon)">
                        GlowDesk · BookBeauty (MedSpa &amp; Salon)
                      </option>
                      <option value="CaseDesk (Legal)">
                        CaseDesk · Counsel AI · Intake Pro (Legal)
                      </option>
                      <option value="Vexalo Partners (Agency)">
                        Vexalo Partners · WhiteDesk · Resell (Agency)
                      </option>
                      <option value="Custom Vexalo AI System">
                        Custom Vexalo AI System
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Deployment Goals
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Briefly describe your intake volume, calendar stack, or white-label requirements..."
                    className="w-full rounded-xl border border-white/10 bg-[#05070B] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-white/30 focus:outline-none resize-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-full px-4 py-2.5 text-sm font-medium text-slate-400 transition-colors hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-all hover:bg-slate-200"
                  >
                    {copy.submitLabel}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="py-8 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white">
                <Check className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-white">
                Request Logged with Vexalo AI
              </h3>
              <p className="mt-2 text-sm text-slate-400 max-w-sm mx-auto leading-relaxed">
                Thank you, {name || "Partner"}. Our engineering team has queued
                your <span className="text-white">{vertical}</span> brief and
                will respond within 24 hours.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 rounded-full bg-white px-6 py-2.5 text-sm font-medium text-black transition-colors hover:bg-slate-200"
              >
                Done
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
