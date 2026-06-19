"use client";

import { motion } from "motion/react";
import { BrainCircuit, Users, Building, Cpu, Sparkles } from "lucide-react";

export function AiHrDepartment() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative py-32 overflow-hidden bg-[#050508]">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#22d3ee]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] bg-[#a855f7]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col lg:flex-row gap-16 items-center"
        >
          {/* Text Content */}
          <div className="flex-1 space-y-8">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-cyan-400">
              <Sparkles className="size-4" />
              <span className="text-sm font-medium">Next-Gen HR Operations</span>
            </motion.div>
            <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white">
              Your Complete HR Department <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22d3ee] to-[#6398f5]">Powered by AI</span>
            </motion.h2>
            <motion.p variants={itemVariants} className="text-lg text-muted-foreground max-w-2xl text-balance">
              Apex HRMS can automate and manage HR operations with minimal human intervention. From hiring to payroll, attendance to employee analytics, AI works alongside your HR team to increase productivity and reduce manual effort.
            </motion.p>
          </div>

          {/* Visual Content - Floating Workflow */}
          <div className="flex-1 relative w-full aspect-square max-w-lg mx-auto">
            <div className="absolute inset-0 rounded-full border border-white/10 animate-[spin_60s_linear_infinite]" />
            <div className="absolute inset-8 rounded-full border border-white/5 animate-[spin_40s_linear_infinite_reverse]" />
            
            {/* Center Brain/AI Core */}
            <motion.div 
              variants={itemVariants}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <div className="relative flex items-center justify-center size-32 rounded-3xl bg-gradient-to-br from-[#22d3ee]/20 to-[#6398f5]/20 border border-white/10 backdrop-blur-xl shadow-[0_0_50px_rgba(34,211,238,0.2)]">
                <BrainCircuit className="size-12 text-[#22d3ee]" />
                <div className="absolute inset-0 rounded-3xl animate-pulse bg-gradient-to-br from-[#22d3ee]/0 to-[#22d3ee]/10" />
              </div>
            </motion.div>

            {/* Orbiting Elements */}
            {[
              { icon: Users, label: "Recruitment", angle: 0, delay: 0 },
              { icon: Building, label: "Management", angle: 120, delay: 0.2 },
              { icon: Cpu, label: "Analytics", angle: 240, delay: 0.4 }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + item.delay, duration: 0.8, type: "spring" }}
                viewport={{ once: true }}
                className="absolute top-1/2 left-1/2"
                style={{
                  transform: `translate(-50%, -50%) rotate(${item.angle}deg) translateY(-140px) rotate(-${item.angle}deg)`
                }}
              >
                <div className="flex flex-col items-center gap-3">
                  <div className="flex items-center justify-center size-16 rounded-2xl bg-[#050508] border border-white/10 shadow-xl group hover:border-[#22d3ee]/50 transition-colors duration-500">
                    <item.icon className="size-6 text-muted-foreground group-hover:text-[#22d3ee] transition-colors duration-500" />
                  </div>
                  <span className="text-xs font-medium text-muted-foreground bg-[#050508]/50 px-3 py-1 rounded-full border border-white/5 backdrop-blur-sm">
                    {item.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
