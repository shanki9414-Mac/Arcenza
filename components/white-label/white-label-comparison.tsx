"use client";

import { motion } from "motion/react";
import { Check, X } from "lucide-react";

export function WhiteLabelComparison() {
  return (
    <section className="relative py-32 overflow-hidden bg-[#0a0a0f]">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            Skip Years Of Development
          </motion.h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[2rem] border border-white/10 overflow-hidden bg-black/20"
        >
          <div className="grid grid-cols-2 lg:grid-cols-3">
            {/* Header */}
            <div className="p-6 hidden lg:block border-b border-white/10" />
            <div className="p-6 text-center border-b border-white/10 bg-red-500/5">
              <h3 className="text-xl font-bold text-white">Build Yourself</h3>
            </div>
            <div className="p-6 text-center border-b border-white/10 bg-gradient-to-b from-emerald-500/20 to-transparent">
              <h3 className="text-xl font-bold text-emerald-400">Apex White Label</h3>
            </div>

            {/* Rows */}
            {[
              { label: "Cost", build: "$100,000+ Development Cost", apex: "$3,400 Setup" },
              { label: "Time to Market", build: "12-24 Months Build Time", apex: "Launch In Days" },
              { label: "Engineering", build: "Developer Team Required", apex: "No Developers Required" },
              { label: "AI Tech", build: "AI Development Required", apex: "AI Included" },
              { label: "Upkeep", build: "Maintenance Required", apex: "Maintenance Included" },
              { label: "Servers", build: "Infrastructure Required", apex: "Infrastructure Included" }
            ].map((row, i) => (
              <div key={i} className="contents">
                <div className="p-6 text-white/60 font-medium hidden lg:flex items-center border-b border-white/5">
                  {row.label}
                </div>
                <div className="p-6 border-b border-white/5 bg-red-500/5 flex items-center justify-center text-center">
                  <div className="flex flex-col items-center gap-2 text-white/80">
                    <X className="size-5 text-red-500" />
                    <span className="text-sm">{row.build}</span>
                  </div>
                </div>
                <div className="p-6 border-b border-white/5 bg-emerald-500/5 flex items-center justify-center text-center">
                  <div className="flex flex-col items-center gap-2 text-white font-semibold">
                    <Check className="size-5 text-emerald-400" />
                    <span className="text-sm">{row.apex}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
