"use client";

import { motion } from "motion/react";
import { FileText, Video, MessageSquare, BarChart3, Zap } from "lucide-react";

export function PricingAiCredits() {
  const creditExamples = [
    {
      credits: 100,
      title: "50 Resume Screenings",
      icon: FileText,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
      border: "border-blue-400/20"
    },
    {
      credits: 100,
      title: "20 AI Interviews",
      icon: Video,
      color: "text-purple-400",
      bg: "bg-purple-400/10",
      border: "border-purple-400/20"
    },
    {
      credits: 50,
      title: "100 AI Chat Queries",
      icon: MessageSquare,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
      border: "border-emerald-400/20"
    },
    {
      credits: 200,
      title: "Advanced Workforce Analysis",
      icon: BarChart3,
      color: "text-cyan-400",
      bg: "bg-cyan-400/10",
      border: "border-cyan-400/20"
    }
  ];

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#a855f7]/10 border border-[#a855f7]/20 text-[#a855f7] mb-6"
          >
            <Zap className="size-4" />
            <span className="text-sm font-medium">Simple Token System</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            How AI Credits Work
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Our transparent credit system lets you allocate AI power exactly where your HR team needs it most.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {creditExamples.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="p-6 rounded-3xl bg-[#0a0a0f] border border-white/10 flex items-center justify-between group hover:border-white/20 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className={`p-4 rounded-2xl ${item.bg} ${item.color} ${item.border} border group-hover:scale-110 transition-transform`}>
                  <item.icon className="size-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white mb-1">{item.credits} <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Credits =</span></div>
                  <div className="text-white/80 font-medium">{item.title}</div>
                </div>
              </div>
              
              {/* Visual mini-chart/animation */}
              <div className="hidden sm:flex items-center gap-1 opacity-50 group-hover:opacity-100 transition-opacity">
                {[...Array(5)].map((_, j) => (
                  <motion.div 
                    key={j}
                    animate={{ height: ["10px", "30px", "10px"] }}
                    transition={{ duration: 1.5, delay: j * 0.2, repeat: Infinity }}
                    className={`w-1.5 rounded-full bg-current ${item.color}`}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
