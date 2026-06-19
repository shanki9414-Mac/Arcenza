"use client";

import { motion } from "motion/react";
import { Check, Rocket, ShieldCheck } from "lucide-react";

export function WhiteLabelPricing() {
  return (
    <section className="relative py-32 overflow-hidden bg-[#050508]" id="pricing">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            Launch Your AI HRMS Business Today
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Setup Fee Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-[3rem] bg-black/40 border border-[#a855f7]/30 backdrop-blur-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-3 bg-gradient-to-bl from-[#a855f7] to-[#22d3ee] rounded-bl-3xl text-white text-sm font-bold shadow-lg">
              One-Time Payment
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-4 mt-4">Setup Fee</h3>
            
            <div className="flex items-end gap-3 mb-8">
              <span className="text-6xl font-black text-white">$3,400</span>
              <span className="text-xl text-white/40 line-through mb-2">$4,000</span>
            </div>

            <div className="space-y-4 mb-8">
              {["White Label Setup", "Brand Customization", "Domain Configuration", "Platform Deployment", "Admin Access", "Launch Support"].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-white/80">
                  <Check className="size-5 text-[#a855f7]" />
                  {item}
                </div>
              ))}
            </div>

            <button className="w-full py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white font-bold transition-colors">
              Get Started
            </button>
          </motion.div>

          {/* Monthly Platform Fee Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 rounded-[3rem] bg-gradient-to-b from-[#22d3ee]/10 to-transparent border border-[#22d3ee]/50 backdrop-blur-xl relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10" />
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-4">Monthly Platform Fee</h3>
              
              <div className="flex items-end gap-2 mb-8">
                <span className="text-6xl font-black text-white">$550</span>
                <span className="text-xl text-white/50 mb-2">/ Month</span>
              </div>

              <div className="space-y-4 mb-8">
                {["Hosting & Maintenance", "Updates & Security", "AI Infrastructure", "Technical Support", "Platform Monitoring"].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-white/80">
                    <ShieldCheck className="size-5 text-[#22d3ee]" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-black/40 border border-[#22d3ee]/20 mb-8">
                <div className="font-semibold text-white mb-3 flex items-center gap-2">
                  <Rocket className="size-4 text-[#22d3ee]" /> Included AI Credits:
                </div>
                <div className="space-y-2 text-sm text-white/70">
                  <div className="flex justify-between"><span>AI Processing</span><span className="text-[#22d3ee]">Included</span></div>
                  <div className="flex justify-between"><span>AI Interview Credits</span><span className="text-[#22d3ee]">Included</span></div>
                  <div className="flex justify-between"><span>AI Resume Analysis</span><span className="text-[#22d3ee]">Included</span></div>
                  <div className="flex justify-between"><span>AI Assistant Credits</span><span className="text-[#22d3ee]">Included</span></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
