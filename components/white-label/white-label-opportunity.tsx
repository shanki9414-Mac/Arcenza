"use client";

import { motion } from "motion/react";
import { Code2, PenTool, Wrench, BrainCircuit, Server, Cog } from "lucide-react";

export function WhiteLabelOpportunity() {
  const eliminatedTasks = [
    { title: "No Developers", icon: Code2 },
    { title: "No Product Team", icon: PenTool },
    { title: "No Maintenance", icon: Wrench },
    { title: "No AI Development", icon: BrainCircuit },
    { title: "No Infrastructure", icon: Server },
    { title: "No Tech Complexity", icon: Cog }
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#0a0a0f]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6 text-balance"
          >
            Build A SaaS Business Without Building Software
          </motion.h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Most founders spend years and hundreds of thousands of dollars building software. With Apex White Label, you bypass the development phase entirely and launch instantly.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="text-xl font-medium text-white mb-8 pb-4 border-b border-white/10">
              Skip The Hard Part:
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {eliminatedTasks.map((task, i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-red-500/5 border border-red-500/10 text-white/70 group hover:bg-red-500/10 transition-colors">
                  <task.icon className="size-5 text-red-400 group-hover:scale-110 transition-transform" />
                  <span className="line-through decoration-red-500/50 decoration-2">{task.title}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-teal-500/20 blur-[100px] rounded-full pointer-events-none" />
            <div className="p-8 md:p-12 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-xl relative z-10">
              <div className="text-2xl font-bold text-white mb-8 pb-4 border-b border-white/10 flex items-center gap-3">
                <div className="size-3 rounded-full bg-emerald-400 animate-pulse" />
                You Focus Only On:
              </div>
              <ul className="space-y-6 text-xl text-emerald-100/90 font-medium">
                <li className="flex items-center gap-4">
                  <div className="size-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 border border-emerald-500/30">1</div>
                  Sales
                </li>
                <li className="flex items-center gap-4">
                  <div className="size-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 border border-emerald-500/30">2</div>
                  Marketing
                </li>
                <li className="flex items-center gap-4">
                  <div className="size-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 border border-emerald-500/30">3</div>
                  Client Acquisition
                </li>
                <li className="flex items-center gap-4">
                  <div className="size-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 border border-emerald-500/30">4</div>
                  Revenue Growth
                </li>
              </ul>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
