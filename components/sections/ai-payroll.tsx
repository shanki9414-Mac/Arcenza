"use client";

import { motion } from "motion/react";
import { DollarSign, FileSpreadsheet, Building2, TrendingUp, RefreshCw } from "lucide-react";

export function AiPayroll() {
  return (
    <section className="relative py-32 overflow-hidden bg-[#050508]">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-[#050508] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex-1 space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400">
              <RefreshCw className="size-4 animate-spin-slow" />
              <span className="text-sm font-medium">Zero-touch Payroll</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white">
              Payroll Processed <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-[#a855f7]">Automatically</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Generate payroll, calculate deductions, process reimbursements, and create salary reports automatically using AI. Say goodbye to spreadsheet errors.
            </p>
            
            <ul className="space-y-4 pt-4">
              {['Automatic payroll generation', 'Smart tax calculations', 'Expense & reimbursement processing', 'Compliance support'].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="size-1.5 rounded-full bg-blue-400" />
                  <span className="text-white/80">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Visual Content - Financial Dashboard */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex-1 w-full max-w-xl"
          >
            <div className="relative p-6 rounded-3xl bg-[#0a0a0f] border border-white/10 shadow-2xl">
              {/* Top Stats */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-500/10 to-transparent border border-blue-500/20">
                  <div className="flex items-center gap-2 text-blue-400 mb-2">
                    <DollarSign className="size-4" />
                    <span className="text-xs font-semibold uppercase tracking-wider">Total Payroll</span>
                  </div>
                  <div className="text-3xl font-bold text-white">$248,500</div>
                  <div className="text-xs text-muted-foreground mt-1">Processed instantly</div>
                </div>
                <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/20">
                  <div className="flex items-center gap-2 text-purple-400 mb-2">
                    <Building2 className="size-4" />
                    <span className="text-xs font-semibold uppercase tracking-wider">Taxes</span>
                  </div>
                  <div className="text-3xl font-bold text-white">$42,300</div>
                  <div className="text-xs text-muted-foreground mt-1">Auto-calculated</div>
                </div>
              </div>

              {/* Animated processing list */}
              <div className="space-y-3">
                <div className="flex items-center justify-between px-2 pb-2 border-b border-white/5 text-xs text-muted-foreground uppercase tracking-wider">
                  <span>Department</span>
                  <span>Amount</span>
                  <span>Status</span>
                </div>
                {[
                  { dept: "Engineering", amount: "$120,400", delay: 0 },
                  { dept: "Marketing", amount: "$45,200", delay: 0.2 },
                  { dept: "Sales", amount: "$82,900", delay: 0.4 },
                ].map((row, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + row.delay, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-1.5 rounded-lg bg-white/5">
                        <FileSpreadsheet className="size-4 text-gray-400" />
                      </div>
                      <span className="text-sm text-white font-medium">{row.dept}</span>
                    </div>
                    <span className="text-sm text-white">{row.amount}</span>
                    <div className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-md">
                      <TrendingUp className="size-3" />
                      Paid
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
