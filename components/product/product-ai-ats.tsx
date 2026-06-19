"use client";

import { motion } from "motion/react";
import { Filter, Star, Upload, BarChart, CheckCircle2 } from "lucide-react";

export function ProductAiAts() {
  const features = [
    { icon: Upload, text: "Resume Upload" },
    { icon: BarChart, text: "Resume Parsing" },
    { icon: Star, text: "Candidate Ranking" },
    { icon: Filter, text: "Candidate Filtering" },
    { icon: CheckCircle2, text: "AI Screening" }
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#0a0a0f]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 mb-6"
          >
            <Filter className="size-4" />
            <span className="text-sm font-medium">Smart Applicant Tracking</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            AI Applicant Tracking System
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-4"
          >
            {features.map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400">
                  <item.icon className="size-5" />
                </div>
                <span className="text-white font-medium">{item.text}</span>
              </div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 relative"
          >
            {/* Visual Dashboard */}
            <div className="p-6 rounded-[2rem] bg-black/40 border border-white/10 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                    <Star className="size-4 text-white" />
                  </div>
                  <div className="text-white font-medium">Live Ranking Dashboard</div>
                </div>
                <div className="text-xs text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full border border-emerald-400/20 flex items-center gap-1">
                  <div className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Scanning Resumes
                </div>
              </div>

              {/* Animated scanning lines */}
              <div className="space-y-3">
                {[1, 2, 3].map((_, i) => (
                  <div key={i} className="h-16 rounded-xl bg-white/5 border border-white/5 relative overflow-hidden flex items-center px-4">
                    <motion.div 
                      className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-transparent via-purple-500/20 to-transparent"
                      animate={{ x: ["-100%", "400%"] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: i * 0.5 }}
                    />
                    <div className="flex items-center gap-4 w-full">
                      <div className="w-10 h-10 rounded-lg bg-white/10" />
                      <div className="space-y-2 flex-1">
                        <div className="h-2 w-1/3 rounded-full bg-white/20" />
                        <div className="h-2 w-1/4 rounded-full bg-white/10" />
                      </div>
                      <div className="h-6 w-16 rounded-full bg-white/5" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
