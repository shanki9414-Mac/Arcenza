"use client";

import { motion } from "motion/react";
import { PieChart, TrendingDown, Users, Activity } from "lucide-react";

export function AiAnalytics() {
  return (
    <section className="relative py-32 overflow-hidden bg-[#050508]">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22d3ee]/10 border border-[#22d3ee]/20 text-[#22d3ee] mb-6"
          >
            <PieChart className="size-4" />
            <span className="text-sm font-medium">Predictive Intelligence</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            Transform Data Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22d3ee] to-[#a855f7]">Decisions</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            AI continuously analyzes employee performance, attendance, hiring trends, retention rates, and workforce productivity to give you actionable insights.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Card 1: Attrition Prediction */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <TrendingDown className="size-24" />
            </div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-red-500/10 text-red-400">
                <TrendingDown className="size-5" />
              </div>
              <h3 className="text-white font-medium">Attrition Risk</h3>
            </div>
            <div className="text-4xl font-bold text-white mb-2">4.2%</div>
            <p className="text-sm text-red-400 mb-6 flex items-center gap-1">
              <span>+0.5% predicted next quarter</span>
            </p>
            <div className="space-y-3">
              <div className="text-xs text-muted-foreground mb-1">High-risk departments</div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-white/80 w-16">Sales</span>
                  <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: "65%" }} transition={{ duration: 1 }} className="h-full bg-red-400" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-white/80 w-16">Support</span>
                  <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: "45%" }} transition={{ duration: 1 }} className="h-full bg-orange-400" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Productivity Analysis */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="p-6 rounded-3xl bg-gradient-to-b from-[#6398f5]/10 to-transparent border border-[#6398f5]/20 backdrop-blur-sm relative overflow-hidden"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-[#6398f5]/20 text-[#6398f5]">
                <Activity className="size-5" />
              </div>
              <h3 className="text-white font-medium">Productivity Index</h3>
            </div>
            <div className="text-4xl font-bold text-white mb-2">92/100</div>
            <p className="text-sm text-emerald-400 mb-6 flex items-center gap-1">
              <span>Top 5% in industry</span>
            </p>
            
            <div className="h-24 flex items-end gap-1.5 justify-between px-2">
              {[40, 50, 45, 60, 75, 80, 92].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  transition={{ duration: 0.8, delay: 0.2 + (i * 0.1) }}
                  viewport={{ once: true }}
                  className="w-full bg-gradient-to-t from-[#6398f5]/20 to-[#6398f5] rounded-t-sm"
                />
              ))}
            </div>
          </motion.div>

          {/* Card 3: Hiring Trends */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm lg:col-span-1 md:col-span-2"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-[#a855f7]/10 text-[#a855f7]">
                <Users className="size-5" />
              </div>
              <h3 className="text-white font-medium">Diversity & Inclusion</h3>
            </div>
            
            <div className="flex items-center justify-center h-40 relative">
              {/* Circular Chart Mockup */}
              <svg viewBox="0 0 100 100" className="size-32 -rotate-90">
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="rgba(255,255,255,0.05)" strokeWidth="15" />
                <motion.circle 
                  cx="50" cy="50" r="40" fill="transparent" 
                  stroke="#a855f7" strokeWidth="15" 
                  strokeDasharray="251.2" strokeDashoffset="100.48"
                  initial={{ strokeDashoffset: 251.2 }}
                  whileInView={{ strokeDashoffset: 100.48 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  viewport={{ once: true }}
                />
                <motion.circle 
                  cx="50" cy="50" r="40" fill="transparent" 
                  stroke="#22d3ee" strokeWidth="15" 
                  strokeDasharray="251.2" strokeDashoffset="200"
                  initial={{ strokeDashoffset: 251.2 }}
                  whileInView={{ strokeDashoffset: 200 }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                  viewport={{ once: true }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-white">45%</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Target</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
