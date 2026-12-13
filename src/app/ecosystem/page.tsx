"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Check, ArrowUpRight, Sparkles } from "lucide-react";
import { VEXEL_VERTICALS, type VexelProductVertical } from "@/lib/vexel-data";
import { VexelLogo } from "@/components/VexelLogo";
import { Footer } from "@/components/Footer";
import { InquiryModal, type InquiryMode } from "@/components/InquiryModal";

function EcosystemLauncherContent() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("vertical");

  const [selectedId, setSelectedId] = useState<string>(
    VEXEL_VERTICALS.some((v) => v.id === initialParam)
      ? (initialParam as string)
      : VEXEL_VERTICALS[0].id
  );
  const [inquiryMode, setInquiryMode] = useState<InquiryMode>(null);

  const active: VexelProductVertical =
    VEXEL_VERTICALS.find((v) => v.id === selectedId) ?? VEXEL_VERTICALS[0];

  const modalDefaultVertical = `${active.name} (${
    active.id === "dental"
      ? "Dental"
      : active.id === "realty"
        ? "Real Estate"
        : active.id === "aesthetics"
          ? "MedSpa & Salon"
          : active.id === "legal"
            ? "Legal"
            : "Agency"
  })`;

  return (
    <div className="min-h-screen flex flex-col bg-[#05070B] text-white">
      {/* Minimalist Top Bar */}
      <header className="sticky top-0 z-40 w-full bg-[#05070B]/80 backdrop-blur-xl border-b border-white/[0.08]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/" className="focus:outline-none">
              <VexelLogo />
            </Link>
            <span className="hidden sm:inline-block text-slate-600">/</span>
            <span className="hidden sm:inline-block text-sm font-medium text-slate-300">
              Vexalo Ecosystem
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Vexalo AI
            </Link>
            <button
              type="button"
              onClick={() => setInquiryMode("project")}
              className="rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition-all hover:bg-slate-200 cursor-pointer"
            >
              Deploy Now →
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1 text-xs font-medium tracking-widest uppercase text-slate-300">
              <Sparkles className="h-3 w-3" />
              ECOSYSTEM LAUNCHER · BY VEXALO AI
            </div>
            <h1 className="mt-5 text-4xl sm:text-5xl font-semibold tracking-tight text-white">
              Select Your Industry AI Platform
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
              Every Vexalo AI vertical ships pre-trained on domain workflows,
              triage rules, and calendar synchronization—deployed custom to your
              business in 7 days.
            </p>
          </div>

          {/* Interactive Selector + Live Model Spec */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Industry Selector List */}
            <div className="lg:col-span-5 space-y-3">
              {VEXEL_VERTICALS.map((vertical) => {
                const isActive = vertical.id === active.id;
                return (
                  <button
                    key={vertical.id}
                    type="button"
                    onClick={() => setSelectedId(vertical.id)}
                    className={`w-full text-left rounded-2xl border p-5 transition-all cursor-pointer ${
                      isActive
                        ? "border-white/30 bg-[#0B0F17] shadow-[0_0_30px_rgba(255,255,255,0.04)]"
                        : "border-white/[0.08] bg-[#0B0F17]/50 hover:border-white/20 hover:bg-[#0B0F17]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-base font-semibold tracking-tight text-white">
                        {vertical.name}
                      </span>
                      <span className="text-xs font-medium text-slate-300">
                        {vertical.price}
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
                      <span>{vertical.industry}</span>
                      <span className="text-slate-600">·</span>
                      <span className="text-slate-300">
                        {vertical.modules.join(", ")}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Active Vertical Architecture & Live Simulation */}
            <div className="lg:col-span-7">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="specular-card rounded-3xl bg-[#0B0F17] p-7 sm:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
                  <div>
                    <span className="text-xs font-medium tracking-widest uppercase text-slate-400">
                      {active.industry}
                    </span>
                    <h2 className="mt-1.5 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                      {active.name}
                    </h2>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {active.modules.map((mod) => (
                        <span
                          key={mod}
                          className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-slate-200"
                        >
                          {mod}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-semibold text-white">
                      {active.price}
                    </div>
                    <div className="text-xs text-slate-400">
                      Turnaround: {active.turnaround}
                    </div>
                  </div>
                </div>

                <p className="mt-6 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {active.tagline}
                </p>

                {/* Capabilities */}
                <div className="mt-6 space-y-2.5">
                  {active.capabilities.map((cap) => (
                    <div
                      key={cap}
                      className="flex items-center gap-3 text-sm text-slate-300"
                    >
                      <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white shrink-0">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>

                {/* Live Autonomous Intake Transcript Preview */}
                <div className="mt-8 rounded-2xl border border-white/10 bg-[#05070B] p-5 space-y-4">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 uppercase tracking-wider">
                    <span>Simulated Receptionist Flow</span>
                    <span>24/7 Autonomous</span>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5 text-slate-300">
                      <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-500 mb-1">
                        Inbound Client
                      </span>
                      “{active.samplePrompt}”
                    </div>

                    <div className="rounded-xl border border-white/15 bg-white/[0.04] p-3.5 text-white">
                      <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-400 mb-1">
                        {active.name} Agent
                      </span>
                      “{active.sampleResponse}”
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs text-slate-400">
                    <span>System Output</span>
                    <span className="font-mono text-slate-200">
                      {active.bookingOutcome}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setInquiryMode("project")}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-all hover:bg-slate-200 cursor-pointer"
                  >
                    Launch {active.shortName}
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setInquiryMode("partner")}
                    className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-white transition-all hover:border-white/30 hover:bg-white/[0.07] cursor-pointer"
                  >
                    WhiteDesk / Partner Inquiry
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <InquiryModal
        mode={inquiryMode}
        onClose={() => setInquiryMode(null)}
        defaultVertical={modalDefaultVertical}
      />
    </div>
  );
}

export default function EcosystemPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#05070B] flex items-center justify-center text-sm text-slate-400">
          Loading Vexalo Ecosystem...
        </div>
      }
    >
      <EcosystemLauncherContent />
    </Suspense>
  );
}
