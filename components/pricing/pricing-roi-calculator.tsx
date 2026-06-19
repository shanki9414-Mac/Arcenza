"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Calculator, Clock, DollarSign, Users } from "lucide-react";

export function PricingRoiCalculator() {
  const [employees, setEmployees] = useState(150);
  const [recruitments, setRecruitments] = useState(10);
  const [hrTeam, setHrTeam] = useState(3);

  // Calculated values (Derived directly from state)
  const hoursSaved = (employees * 2) + (recruitments * 15) + (hrTeam * 10);
  const hiringDaysSaved = recruitments * 12; // 12 days saved per hire
  const annualSavings = (hoursSaved * 40) * 12; // $40/hr average * 12 months

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#22d3ee]/10 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            See How Much Time <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22d3ee] to-[#6398f5]">AI Saves</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Inputs */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8 p-8 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-md"
          >
            <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-6">
              <div className="p-3 bg-[#22d3ee]/10 text-[#22d3ee] rounded-xl">
                <Calculator className="size-6" />
              </div>
              <h3 className="text-2xl font-semibold text-white">Your Metrics</h3>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <label className="text-white font-medium">Total Employees</label>
                  <span className="text-[#22d3ee] font-bold">{employees}</span>
                </div>
                <input 
                  type="range" 
                  min="10" max="1000" step="10" 
                  value={employees} 
                  onChange={(e) => setEmployees(Number(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#22d3ee]"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <label className="text-white font-medium">Recruitments Per Month</label>
                  <span className="text-[#6398f5] font-bold">{recruitments}</span>
                </div>
                <input 
                  type="range" 
                  min="1" max="100" step="1" 
                  value={recruitments} 
                  onChange={(e) => setRecruitments(Number(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#6398f5]"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <label className="text-white font-medium">HR Team Size</label>
                  <span className="text-[#a855f7] font-bold">{hrTeam}</span>
                </div>
                <input 
                  type="range" 
                  min="1" max="50" step="1" 
                  value={hrTeam} 
                  onChange={(e) => setHrTeam(Number(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#a855f7]"
                />
              </div>
            </div>
          </motion.div>

          {/* Outputs */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#22d3ee]/10 to-transparent border border-[#22d3ee]/20">
              <Clock className="size-6 text-[#22d3ee] mb-4" />
              <div className="text-4xl font-bold text-white mb-2">{hoursSaved}</div>
              <div className="text-sm text-white/70">Hours Saved Monthly</div>
            </div>

            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#6398f5]/10 to-transparent border border-[#6398f5]/20">
              <Users className="size-6 text-[#6398f5] mb-4" />
              <div className="text-4xl font-bold text-white mb-2">{hiringDaysSaved}</div>
              <div className="text-sm text-white/70">Hiring Days Reduced</div>
            </div>

            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#a855f7]/10 to-transparent border border-[#a855f7]/20 sm:col-span-2">
              <DollarSign className="size-6 text-[#a855f7] mb-4" />
              <div className="text-5xl md:text-6xl font-bold text-white mb-2">
                ${annualSavings.toLocaleString()}
              </div>
              <div className="text-sm text-white/70">Estimated Annual Savings (USD)</div>
              
              <div className="mt-6 p-4 rounded-xl bg-black/40 text-xs text-muted-foreground border border-white/5">
                * Calculation based on average HR hourly rate of $40/hr and industry standard time-to-hire metrics.
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
