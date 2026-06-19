"use client";

import { motion } from "motion/react";
import { CheckCircle2, TrendingUp } from "lucide-react";

export function WhiteLabelPowerfulMessaging() {
  const benefits = [
    "Set Your Own Pricing",
    "Keep 100% Of Customer Revenue",
    "Build Monthly Recurring Revenue",
    "Launch Under Your Brand",
    "Scale Internationally",
    "No Development Team Required",
    "No Product Development Cost",
    "No AI Infrastructure Management",
    "Focus Only On Sales And Growth"
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#0a0a0f]">
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-tl from-[#a855f7]/10 to-transparent rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <TrendingUp className="size-4" />
              <span className="text-sm font-medium">The Power of SaaS</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
              Build An Asset That Generates <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] to-[#22d3ee]">Recurring Revenue</span>
            </h2>
            
            <p className="text-xl text-muted-foreground leading-relaxed">
              Every new customer increases your monthly recurring revenue. Instead of selling one-time services, you build a subscription business that can grow month after month.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-8 md:p-10 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-[2.5rem] pointer-events-none" />
            
            <div className="grid gap-4 relative z-10">
              {benefits.map((benefit, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-black/40 border border-white/5 hover:bg-black/60 hover:border-emerald-500/30 transition-all group"
                >
                  <CheckCircle2 className="size-6 text-emerald-400 group-hover:scale-110 transition-transform" />
                  <span className="text-lg font-medium text-white/90">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
