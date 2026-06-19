"use client";

import { motion } from "motion/react";
import { ShieldCheck, Timer, Zap, Search, PieChart, MessageSquare } from "lucide-react";

export function PricingTrust() {
  const cards = [
    {
      title: "Reduce Hiring Time by 70%",
      description: "AI screens resumes and shortlists candidates instantly.",
      icon: Timer,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
      border: "border-blue-400/20"
    },
    {
      title: "Automate Payroll Processing",
      description: "Zero-touch payroll generation with perfect compliance.",
      icon: Zap,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
      border: "border-emerald-400/20"
    },
    {
      title: "24/7 AI HR Assistant",
      description: "Answer employee queries and pull data instantly.",
      icon: MessageSquare,
      color: "text-[#a855f7]",
      bg: "bg-[#a855f7]/10",
      border: "border-[#a855f7]/20"
    },
    {
      title: "AI Driven Recruitment",
      description: "From matching skills to conducting preliminary interviews.",
      icon: Search,
      color: "text-[#22d3ee]",
      bg: "bg-[#22d3ee]/10",
      border: "border-[#22d3ee]/20"
    },
    {
      title: "Smart Workforce Analytics",
      description: "Predict attrition and identify top performers automatically.",
      icon: PieChart,
      color: "text-orange-400",
      bg: "bg-orange-400/10",
      border: "border-orange-400/20"
    },
    {
      title: "Enterprise Security",
      description: "Bank-grade encryption protecting your most sensitive data.",
      icon: ShieldCheck,
      color: "text-white",
      bg: "bg-white/10",
      border: "border-white/20"
    }
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#0a0a0f]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            Why Companies Choose Apex HRMS
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/[0.08] transition-colors"
            >
              <div className={`size-12 rounded-2xl flex items-center justify-center mb-6 border ${card.bg} ${card.color} ${card.border}`}>
                <card.icon className="size-6" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{card.title}</h3>
              <p className="text-sm text-muted-foreground">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
