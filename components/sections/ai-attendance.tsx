"use client";

import { motion } from "motion/react";
import { Clock, Calendar, ShieldCheck, Zap } from "lucide-react";

export function AiAttendance() {
  return (
    <section className="relative py-32 overflow-hidden bg-[#050508]">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            Attendance Tracking <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-[#22d3ee]">Without Manual Work</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Track employee attendance automatically with AI-powered monitoring and reporting. Eliminate timesheets and buddy punching.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
          {/* Main Dashboard Panel */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-8 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-[#22d3ee]" />
            
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-xl font-semibold text-white mb-1">Today&apos;s Attendance</h3>
                <p className="text-sm text-muted-foreground">Real-time workforce visibility</p>
              </div>
              <div className="px-4 py-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-2">
                <span className="relative flex size-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full size-2 bg-emerald-500"></span>
                </span>
                <span className="text-sm font-semibold">Live</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { label: "Present", value: "142", color: "text-emerald-400" },
                { label: "Absent", value: "3", color: "text-red-400" },
                { label: "On Leave", value: "12", color: "text-blue-400" },
              ].map((stat, i) => (
                <div key={i} className="p-4 rounded-2xl bg-black/40 border border-white/5">
                  <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
                  <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
                </div>
              ))}
            </div>

            {/* Animated Chart Mockup */}
            <div className="h-40 flex items-end gap-2 justify-between">
              {[40, 60, 50, 80, 100, 90, 70].map((height, i) => (
                <div key={i} className="w-full relative flex flex-col justify-end group">
                  <motion.div 
                    initial={{ height: 0 }}
                    whileInView={{ height: `${height}%` }}
                    transition={{ duration: 1, delay: 0.3 + (i * 0.1), type: "spring" }}
                    viewport={{ once: true }}
                    className="w-full rounded-t-sm bg-gradient-to-t from-emerald-500/20 to-[#22d3ee]/80 opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="text-[10px] text-muted-foreground text-center mt-2">Day {i+1}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Side Features */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-4 space-y-4"
          >
            {[
              { icon: ShieldCheck, title: "Automated Tracking", desc: "No manual clock-ins" },
              { icon: Calendar, title: "Shift Management", desc: "AI optimized scheduling" },
              { icon: Zap, title: "Overtime Calculus", desc: "Real-time compliance" },
              { icon: Clock, title: "Leave Management", desc: "Auto-approvals based on policy" },
            ].map((feature, i) => (
              <div key={i} className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] transition-colors flex items-start gap-4">
                <div className="p-2 rounded-xl bg-white/5 text-white">
                  <feature.icon className="size-5" />
                </div>
                <div>
                  <h4 className="text-white font-medium text-sm mb-1">{feature.title}</h4>
                  <p className="text-xs text-muted-foreground">{feature.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
