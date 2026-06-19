"use client";

import { motion } from "motion/react";
import { Workflow, UserPlus, CalendarDays, Banknote, BellRing, CheckSquare, FileText } from "lucide-react";

export function ProductAutomations() {
  const workflows = [
    { title: "Auto Hiring Workflow", icon: UserPlus },
    { title: "Auto Interview Scheduling", icon: CalendarDays },
    { title: "Auto Attendance Processing", icon: Clock },
    { title: "Auto Payroll Generation", icon: Banknote },
    { title: "Auto Notifications", icon: BellRing },
    { title: "Auto Approval Chains", icon: CheckSquare },
    { title: "Auto Reports", icon: FileText }
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#0a0a0f]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#a855f7]/10 border border-[#a855f7]/20 text-[#a855f7] mb-6"
          >
            <Workflow className="size-4" />
            <span className="text-sm font-medium">Smart Workflows</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            Automate Repetitive HR Work
          </motion.h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Central Line */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-1 bg-gradient-to-b from-[#a855f7]/50 via-pink-500/50 to-transparent hidden md:block rounded-full" />

          <div className="space-y-12 relative z-10">
            {workflows.map((wf, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}
              >
                <div className="flex-1 w-full flex justify-center md:justify-start">
                  <div className={`w-full max-w-xs p-6 rounded-[2rem] bg-white/5 border border-white/10 flex items-center gap-4 hover:border-[#a855f7]/50 transition-colors backdrop-blur-sm ${i % 2 === 0 ? "md:flex-row-reverse md:text-right" : ""}`}>
                    <div className="p-3 rounded-xl bg-[#a855f7]/20 text-[#a855f7]">
                      {/* @ts-expect-error icon type mismatch */}
                      {wf.icon === Clock ? <Clock className="size-5" /> : <wf.icon className="size-5" />}
                    </div>
                    <div className="font-semibold text-white/90">{wf.title}</div>
                  </div>
                </div>

                <div className="size-10 rounded-full bg-[#0a0a0f] border-4 border-[#a855f7] flex items-center justify-center shrink-0 z-10 hidden md:flex">
                  <div className="size-3 rounded-full bg-white" />
                </div>

                <div className="flex-1 w-full hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Added missing import
import { Clock } from "lucide-react";
