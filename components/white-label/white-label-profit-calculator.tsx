"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { DollarSign, TrendingUp } from "lucide-react";

export function WhiteLabelProfitCalculator() {
  const [clients, setClients] = useState(50);
  const [pricePerMonth, setPricePerMonth] = useState(99);
  const platformCost = 550;
  
  const monthlyRevenue = clients * pricePerMonth;
  const annualRevenue = monthlyRevenue * 12;
  const estimatedProfit = monthlyRevenue - platformCost;

  const examples = [
    { clients: 10, price: 99 },
    { clients: 50, price: 99 },
    { clients: 100, price: 99 },
    { clients: 200, price: 99 }
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#050508]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            See Your Revenue Potential
          </motion.h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The more customers you acquire, the larger your recurring monthly revenue becomes. Calculate your potential profit below.
          </p>
        </div>

        {/* Interactive Calculator */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 md:p-12 rounded-[3rem] bg-white/5 border border-white/10 backdrop-blur-xl relative overflow-hidden mb-20"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent pointer-events-none" />
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            {/* Inputs */}
            <div className="space-y-12">
              <div className="space-y-6">
                <div className="flex justify-between items-center text-white font-medium">
                  <span className="text-lg">Number of Clients</span>
                  <span className="text-2xl font-bold text-[#22d3ee] px-4 py-1 rounded-lg bg-[#22d3ee]/10">{clients}</span>
                </div>
                <input 
                  type="range" 
                  min="5" 
                  max="500" 
                  step="5"
                  value={clients}
                  onChange={(e) => setClients(parseInt(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#22d3ee]"
                />
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-center text-white font-medium">
                  <span className="text-lg">Average Monthly Subscription Price</span>
                  <span className="text-2xl font-bold text-emerald-400 px-4 py-1 rounded-lg bg-emerald-500/10">${pricePerMonth}</span>
                </div>
                <input 
                  type="range" 
                  min="29" 
                  max="499" 
                  step="10"
                  value={pricePerMonth}
                  onChange={(e) => setPricePerMonth(parseInt(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                />
              </div>
            </div>

            {/* Outputs */}
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 rounded-2xl bg-black/40 border border-white/5">
                  <div className="text-white/50 text-sm font-medium uppercase tracking-wider mb-2">Monthly Revenue</div>
                  <div className="text-3xl font-bold text-white">${monthlyRevenue.toLocaleString()}</div>
                </div>
                <div className="p-6 rounded-2xl bg-black/40 border border-white/5">
                  <div className="text-white/50 text-sm font-medium uppercase tracking-wider mb-2">Annual Revenue</div>
                  <div className="text-3xl font-bold text-white">${annualRevenue.toLocaleString()}</div>
                </div>
              </div>

              <div className="p-8 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 relative overflow-hidden">
                <TrendingUp className="absolute -right-4 -bottom-4 size-32 text-emerald-500/20" />
                <div className="relative z-10">
                  <div className="text-emerald-400 font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
                    Estimated Monthly Profit <span className="text-xs text-white/50 lowercase font-normal">(Revenue - $550 Platform Cost)</span>
                  </div>
                  <div className="text-5xl font-black text-white flex items-center gap-1">
                    <DollarSign className="size-8 text-emerald-400" />
                    {estimatedProfit.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Profit Examples Grid */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-white mb-4">Profit Examples</h3>
          <p className="text-muted-foreground text-lg">See how quickly your revenue scales at $99/month per client.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {examples.map((ex, i) => {
            const rev = ex.clients * ex.price;
            const prof = rev - platformCost;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-emerald-500/30 hover:bg-white/10 transition-colors"
              >
                <div className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">Example {i + 1}</div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-white/60">Clients</span>
                    <span className="text-white font-bold">{ex.clients}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-white/60">Your Price</span>
                    <span className="text-white font-bold">${ex.price}/mo</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-white/60">Revenue</span>
                    <span className="text-[#22d3ee] font-bold">${rev.toLocaleString()}/mo</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-white/60">Platform Cost</span>
                    <span className="text-red-400 font-bold">-${platformCost}/mo</span>
                  </div>
                  <div className="pt-4 border-t border-white/10 mt-4">
                    <div className="text-xs text-emerald-400 font-bold uppercase tracking-wider mb-1">Estimated Profit</div>
                    <div className="text-2xl font-black text-white">${prof.toLocaleString()}/mo</div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  );
}
