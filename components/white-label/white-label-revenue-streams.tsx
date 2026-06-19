"use client";

import { motion } from "motion/react";
import { CreditCard, Wrench, GraduationCap, Briefcase, Zap, Building } from "lucide-react";

export function WhiteLabelRevenueStreams() {
  const streams = [
    { title: "Monthly HRMS Subscriptions", desc: "Charge clients monthly.", icon: CreditCard, color: "from-blue-500/20 to-cyan-500/20", borderColor: "border-cyan-500/30" },
    { title: "Implementation Fees", desc: "Charge setup fees.", icon: Wrench, color: "from-purple-500/20 to-pink-500/20", borderColor: "border-pink-500/30" },
    { title: "Training Services", desc: "Offer onboarding services.", icon: GraduationCap, color: "from-emerald-500/20 to-teal-500/20", borderColor: "border-emerald-500/30" },
    { title: "Consulting Services", desc: "HR consulting packages.", icon: Briefcase, color: "from-amber-500/20 to-orange-500/20", borderColor: "border-orange-500/30" },
    { title: "AI Credits Reselling", desc: "Sell additional AI usage.", icon: Zap, color: "from-rose-500/20 to-red-500/20", borderColor: "border-rose-500/30" },
    { title: "Enterprise Contracts", desc: "Large recurring contracts.", icon: Building, color: "from-indigo-500/20 to-blue-500/20", borderColor: "border-indigo-500/30" }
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
            Multiple Revenue Streams
          </motion.h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your SaaS business isn&apos;t just limited to software subscriptions. You have endless ways to monetize your clients.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {streams.map((stream, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-8 rounded-[2rem] bg-gradient-to-br ${stream.color} border ${stream.borderColor} backdrop-blur-sm hover:scale-105 transition-transform flex flex-col items-center text-center`}
            >
              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 mb-6">
                <stream.icon className="size-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{stream.title}</h3>
              <p className="text-white/70 font-medium">{stream.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
