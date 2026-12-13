"use client";

import React from "react";
import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/vexel-data";

export function ProcessTimeline() {
  return (
    <section
      id="vision"
      className="py-24 sm:py-32 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest uppercase text-slate-400">
            Execution Architecture
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            How We Build & Deploy
          </h2>
          <p className="mt-3 text-base text-slate-400">
            From raw domain knowledge to a production-grade autonomous system
            in seven days.
          </p>
        </div>

        <div className="mt-14 relative">
          {/* Connecting horizontal line on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-0 right-0 h-px bg-white/[0.08]"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative"
              >
                <div className="inline-flex h-12 items-center gap-3 rounded-full border border-white/15 bg-[#05070B] px-4 text-xs font-mono text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  <span>{item.step}</span>
                </div>

                <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#0B0F17] p-7">
                  <h3 className="text-lg font-semibold tracking-tight text-white">
                    {item.step}. {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                  <div className="mt-5 pt-4 border-t border-white/[0.08] text-xs font-medium text-slate-300">
                    Deliverable: {item.deliverable}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
