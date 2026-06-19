"use client";

import { motion } from "motion/react";
import { PackageOpen, Brush, Settings2, Rocket } from "lucide-react";

export function WhiteLabelImplementation() {
  const steps = [
    { num: 1, title: "Choose White Label Plan", icon: PackageOpen },
    { num: 2, title: "Provide Branding Assets", icon: Brush },
    { num: 3, title: "We Configure Platform", icon: Settings2 },
    { num: 4, title: "Launch Your SaaS Business", icon: Rocket }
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
            Launch In 4 Simple Steps
          </motion.h2>
          <p className="text-xl text-emerald-400 font-medium">
            Launch within days, not years.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#a855f7]/50 to-transparent -translate-y-1/2 hidden md:block" />

          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative flex flex-col items-center text-center z-10"
              >
                <div className="size-20 rounded-2xl bg-black border-2 border-[#a855f7] flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(168,85,247,0.3)]">
                  <step.icon className="size-8 text-white" />
                </div>
                <div className="text-[#a855f7] font-bold text-sm uppercase tracking-wider mb-2">
                  Step {step.num}
                </div>
                <h3 className="text-xl font-bold text-white leading-tight">
                  {step.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
