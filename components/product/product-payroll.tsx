"use client";

import { motion } from "motion/react";
import { Banknote, Calculator, ShieldAlert, Zap, Clock } from "lucide-react";

export function ProductPayroll() {
  const features = [
    "Salary Processing",
    "Tax Calculation",
    "Overtime Calculation",
    "Payslip Generation",
    "Compliance Checks",
    "Payroll Reports",
    "AI Error Detection"
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#0a0a0f]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            Payroll That <span className="text-emerald-400">Runs Itself</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1 space-y-4"
          >
            {features.map((feature, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <span className="text-white/80">{feature}</span>
                <Banknote className="size-4 text-emerald-500/50" />
              </div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 relative p-8 rounded-[2.5rem] bg-gradient-to-br from-emerald-500/10 to-teal-500/5 border border-emerald-500/20 backdrop-blur-xl"
          >
            <div className="flex flex-col h-full justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-8">
                  <Zap className="size-3" /> Auto-Run Enabled
                </div>
                
                <h3 className="text-2xl font-semibold text-white mb-4">Zero-Touch Processing</h3>
                <p className="text-muted-foreground mb-8">
                  Apex HRMS calculates taxes, deductions, and overtime automatically. The AI audits every payslip for anomalies before generating final outputs, ensuring 100% accuracy.
                </p>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10">
                  <Clock className="size-6 text-emerald-400 mb-3" />
                  <div className="text-2xl font-bold text-white">Save</div>
                  <div className="text-sm text-white/50">HR Time</div>
                </div>
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10">
                  <ShieldAlert className="size-6 text-emerald-400 mb-3" />
                  <div className="text-2xl font-bold text-white">Reduce</div>
                  <div className="text-sm text-white/50">Payroll Errors</div>
                </div>
                <div className="p-4 rounded-2xl bg-black/40 border border-white/10">
                  <Calculator className="size-6 text-emerald-400 mb-3" />
                  <div className="text-2xl font-bold text-white">Automate</div>
                  <div className="text-sm text-white/50">Calculations</div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
