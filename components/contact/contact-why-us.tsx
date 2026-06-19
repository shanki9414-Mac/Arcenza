"use client";

import { motion } from "motion/react";
import { UserPlus, FileSearch, Video, Banknote, Fingerprint, LineChart, ShieldCheck, MessageSquare, MousePointerClick } from "lucide-react";

export function ContactWhyUs() {
  const features = [
    { title: "AI Recruitment Automation", icon: UserPlus },
    { title: "AI Resume Screening", icon: FileSearch },
    { title: "AI Interview Agent", icon: Video },
    { title: "Payroll Automation", icon: Banknote },
    { title: "Attendance Intelligence", icon: Fingerprint },
    { title: "Workforce Analytics", icon: LineChart },
    { title: "Employee Self Service", icon: MousePointerClick },
    { title: "Enterprise Security", icon: ShieldCheck },
    { title: "24/7 AI HR Assistant", icon: MessageSquare }
  ];

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            Why Businesses Choose Apex HRMS
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group flex flex-col items-center text-center gap-4 cursor-default"
            >
              <div className="p-3 rounded-full bg-white/5 border border-white/10 text-[#22d3ee] group-hover:scale-110 transition-transform">
                <feature.icon className="size-6" />
              </div>
              <h3 className="text-sm font-medium text-white/90">{feature.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
