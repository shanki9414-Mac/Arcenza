"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Calculator, DollarSign } from "lucide-react";

export function WhiteLabelRevenueCalculator() {
  const [clients, setClients] = useState(50);
  const pricePerMonth = 99;
  
  const monthlyRevenue = clients * pricePerMonth;
  const yearlyRevenue = monthlyRevenue * 12;

  return (
    <section className="relative py-32 overflow-hidden bg-[#0a0a0f]">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center size-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-8"
          >
            <Calculator className="size-10" />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            Example Revenue Projection
          </motion.h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 md:p-12 rounded-[3rem] bg-white/5 border border-white/10 backdrop-blur-xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent pointer-events-none" />
          
          <div className="relative z-10 flex flex-col items-center">
            <h3 className="text-2xl font-semibold text-white mb-8">Calculate Your SaaS Income</h3>
            
            {/* Slider */}
            <div className="w-full max-w-lg mb-16 space-y-6">
              <div className="flex justify-between text-white/80 font-medium">
                <span>10 Clients</span>
                <span className="text-[#22d3ee] font-bold text-xl">{clients} Clients</span>
                <span>200 Clients</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="200" 
                step="10"
                value={clients}
                onChange={(e) => setClients(parseInt(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#22d3ee]"
              />
              <div className="text-center text-white/50 text-sm">
                Assuming an average subscription of ${pricePerMonth}/month per client
              </div>
            </div>

            {/* Results */}
            <div className="grid sm:grid-cols-2 gap-8 w-full max-w-2xl">
              <div className="p-8 rounded-3xl bg-black/40 border border-white/5 text-center">
                <div className="text-white/60 font-medium mb-4 uppercase tracking-wider text-sm">Monthly Revenue</div>
                <div className="text-4xl md:text-5xl font-bold text-emerald-400 flex items-center justify-center gap-1">
                  <DollarSign className="size-8" />
                  {monthlyRevenue.toLocaleString()}
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-black/40 border border-white/5 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[#22d3ee]/10 to-transparent" />
                <div className="relative z-10">
                  <div className="text-white/60 font-medium mb-4 uppercase tracking-wider text-sm">Yearly Revenue</div>
                  <div className="text-4xl md:text-5xl font-bold text-[#22d3ee] flex items-center justify-center gap-1">
                    <DollarSign className="size-8" />
                    {yearlyRevenue.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
            
            <p className="mt-12 text-white/40 text-center text-sm">
              * This is purely a projection. Your actual revenue depends on your pricing strategy and sales execution.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
