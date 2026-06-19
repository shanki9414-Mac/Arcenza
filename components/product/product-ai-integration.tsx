"use client";

import { motion } from "motion/react";
import { UserPlus, Video, UserCheck, Clock, Banknote, Target, LineChart } from "lucide-react";

export function ProductAiIntegration() {
  const steps = [
    { name: "Hiring", icon: UserPlus, color: "text-blue-400" },
    { name: "Interviewing", icon: Video, color: "text-purple-400" },
    { name: "Onboarding", icon: UserCheck, color: "text-pink-400" },
    { name: "Attendance", icon: Clock, color: "text-emerald-400" },
    { name: "Payroll", icon: Banknote, color: "text-yellow-400" },
    { name: "Performance", icon: Target, color: "text-orange-400" },
    { name: "Workforce Analytics", icon: LineChart, color: "text-cyan-400" },
  ];

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            AI Embedded Into <span className="text-[#a855f7]">Every HR Process</span>
          </motion.h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience a continuous, intelligent pipeline where AI assists at every single stage of the employee lifecycle.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 opacity-20 -translate-y-1/2 hidden md:block" />
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:flex lg:flex-row justify-between gap-6 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className={`size-16 rounded-2xl bg-[#0a0a0f] border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:border-white/30 transition-all shadow-xl`}>
                  <step.icon className={`size-7 ${step.color}`} />
                </div>
                <div className="text-sm font-semibold text-white/80 group-hover:text-white transition-colors">
                  {step.name}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
