"use client";

import { motion } from "motion/react";
import { Server, Users, FileText, Bot, Brain, Zap, LineChart, Clock } from "lucide-react";

export function ProductWhatIs() {
  const traditional = [
    { icon: Server, text: "Stores Data" },
    { icon: Users, text: "Manual Work" },
    { icon: FileText, text: "Static Reports" },
    { icon: Brain, text: "Human Analysis" },
    { icon: Clock, text: "Limited Automation" }
  ];

  const apex = [
    { icon: Bot, text: "Works Like HR Employee" },
    { icon: Brain, text: "Makes Decisions" },
    { icon: LineChart, text: "Provides Insights" },
    { icon: Zap, text: "Automates Workflows" },
    { icon: Clock, text: "Operates 24/7" }
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#0a0a0f]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            Not Software. <br className="hidden md:block" />
            <span className="text-[#22d3ee]">An AI Employee.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Traditional HR software just stores information. Apex HRMS actively works for your company. It performs HR operations, assists employees, analyzes workforce data, automates repetitive tasks, and provides intelligent recommendations.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          
          {/* Traditional Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10"
          >
            <div className="text-xl font-semibold text-white/50 mb-8 border-b border-white/10 pb-4">
              Traditional HRMS
            </div>
            <ul className="space-y-6">
              {traditional.map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-white/50">
                  <div className="p-3 rounded-xl bg-white/5">
                    <item.icon className="size-5" />
                  </div>
                  <span className="font-medium">{item.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Apex Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-[2.5rem] bg-gradient-to-br from-[#a855f7]/10 to-[#22d3ee]/10 border border-[#a855f7]/30 shadow-[0_0_50px_rgba(168,85,247,0.1)] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#22d3ee]/20 rounded-full blur-[80px]" />
            <div className="relative z-10">
              <div className="text-2xl font-bold text-white mb-8 border-b border-white/10 pb-4 flex items-center justify-between">
                Apex HRMS
                <div className="px-3 py-1 rounded-full bg-[#22d3ee]/20 text-[#22d3ee] text-xs font-bold uppercase tracking-wider">
                  Active
                </div>
              </div>
              <ul className="space-y-6">
                {apex.map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-white">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-[#a855f7] to-[#22d3ee] shadow-lg">
                      <item.icon className="size-5 text-white" />
                    </div>
                    <span className="font-semibold text-lg">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
