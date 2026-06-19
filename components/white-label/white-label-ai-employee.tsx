"use client";

import { motion } from "motion/react";
import { Brain, FileSearch, TrendingUp, Mic, CalendarCheck, Wallet, MessageSquare, BarChart } from "lucide-react";

export function WhiteLabelAiEmployee() {
  const capabilities = [
    { title: "Screening Resumes", icon: FileSearch, color: "text-blue-400" },
    { title: "Ranking Candidates", icon: TrendingUp, color: "text-emerald-400" },
    { title: "Conducting Interviews", icon: Mic, color: "text-purple-400" },
    { title: "Managing Attendance", icon: CalendarCheck, color: "text-pink-400" },
    { title: "Processing Payroll", icon: Wallet, color: "text-amber-400" },
    { title: "Answering HR Questions", icon: MessageSquare, color: "text-cyan-400" },
    { title: "Generating Reports", icon: BarChart, color: "text-rose-400" },
    { title: "Working 24/7", icon: Brain, color: "text-white" }
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#0a0a0f]">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[#a855f7]/10 to-[#22d3ee]/10 rounded-full blur-[150px] pointer-events-none" />
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1 relative h-[500px]"
          >
            {/* Animated AI Brain/Network Visual */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="size-32 rounded-full bg-gradient-to-br from-[#a855f7] to-[#22d3ee] flex items-center justify-center z-20 shadow-[0_0_100px_rgba(168,85,247,0.5)] animate-pulse">
                <Brain className="size-16 text-white" />
              </div>
              
              {capabilities.map((cap, i) => {
                const angle = (i * 360) / capabilities.length;
                const radius = 180;
                const x = Math.cos((angle * Math.PI) / 180) * radius;
                const y = Math.sin((angle * Math.PI) / 180) * radius;
                
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 0, y: 0 }}
                    whileInView={{ opacity: 1, x, y }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.1, type: "spring" }}
                    className="absolute z-30"
                  >
                    <div className="flex flex-col items-center gap-2 group cursor-pointer hover:scale-110 transition-transform">
                      <div className="size-14 rounded-2xl bg-black/80 border border-white/20 backdrop-blur-xl flex items-center justify-center shadow-xl">
                        <cap.icon className={`size-6 ${cap.color}`} />
                      </div>
                      <div className="text-xs font-semibold text-white/80 bg-black/60 px-2 py-1 rounded backdrop-blur-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-8">
                        {cap.title}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6">
              Offer Your Clients A Real AI HR Employee
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Your clients won&apos;t just receive HR software. They will receive an intelligent, tireless AI employee capable of handling their entire HR workload automatically.
            </p>
            <p className="text-lg text-white/70">
              When you sell this platform, you are selling massive time savings and extreme efficiency.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
