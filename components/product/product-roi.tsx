"use client";

import { motion } from "motion/react";
import { Clock, TrendingDown, Wallet, Users } from "lucide-react";

export function ProductRoi() {
  const metrics = [
    { title: "Faster Hiring", value: "70%", icon: Clock, color: "text-[#22d3ee]", desc: "Reduce time-to-hire significantly" },
    { title: "Less Manual Work", value: "80%", icon: TrendingDown, color: "text-[#a855f7]", desc: "Automate repetitive HR tasks" },
    { title: "Payroll Time Reduction", value: "60%", icon: Wallet, color: "text-emerald-400", desc: "Process salary payouts faster" },
    { title: "AI HR Assistance", value: "24/7", icon: Users, color: "text-amber-400", desc: "Always available for employees" }
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#050508]">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-gradient-to-r from-[#a855f7]/10 via-[#22d3ee]/10 to-transparent rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            How Much Time Can Apex Save?
          </motion.h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our AI doesn&apos;t just digitize your HR—it actively works to save your company time, reduce operational costs, and boost overall productivity.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-[2rem] bg-black/40 border border-white/10 backdrop-blur-xl flex flex-col items-center text-center group hover:bg-white/5 transition-colors"
            >
              <div className={`p-4 rounded-2xl bg-white/5 border border-white/5 mb-6 group-hover:scale-110 transition-transform`}>
                <metric.icon className={`size-8 ${metric.color}`} />
              </div>
              
              <div className="text-5xl font-bold text-white mb-4">
                {metric.value}
              </div>
              
              <div className={`text-lg font-semibold ${metric.color} mb-2`}>
                {metric.title}
              </div>
              
              <p className="text-sm text-white/50">
                {metric.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
