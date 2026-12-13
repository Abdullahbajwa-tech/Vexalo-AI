"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageSquareCode, CalendarCheck2, Layers } from "lucide-react";
import { ENGINEERING_PILLARS } from "@/lib/vexel-data";

const PILLAR_ICONS = [MessageSquareCode, CalendarCheck2, Layers];

export function EngineeringPillars() {
  return (
    <section id="capabilities" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-widest uppercase text-slate-400">
            Core Capabilities
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            Applied Intelligence, Engineered for Revenue
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {ENGINEERING_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] ?? Layers;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="specular-card rounded-2xl bg-[#0B0F17] p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-200">
                      <Icon className="h-5 w-5 stroke-[1.5]" />
                    </div>
                    <span className="text-xs font-mono text-slate-500">
                      {pillar.index}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-white/[0.08] text-xs text-slate-400">
                  {pillar.spec}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
