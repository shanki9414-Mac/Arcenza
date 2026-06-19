"use client";

import { motion } from "motion/react";
import { Clock, Fingerprint, History, UserX, Lightbulb } from "lucide-react";

export function ProductAttendance() {
  const features = [
    { text: "Attendance Tracking", icon: Fingerprint },
    { text: "Shift Management", icon: Clock },
    { text: "Late Arrival Detection", icon: History },
    { text: "Absenteeism Analysis", icon: UserX },
    { text: "AI Recommendations", icon: Lightbulb }
  ];

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1 relative"
          >
            {/* Visual Dashboard */}
            <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl relative">
              <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-[80px]" />
              
              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <div className="text-white font-medium">Daily Attendance</div>
                  <div className="text-yellow-400 font-bold">96% Present</div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/5">
                    <div className="text-white/50 text-sm mb-1">On Time</div>
                    <div className="text-2xl font-bold text-emerald-400">128</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/5">
                    <div className="text-white/50 text-sm mb-1">Late</div>
                    <div className="text-2xl font-bold text-yellow-400">14</div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-yellow-500/10 border border-yellow-500/20">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="size-5 text-yellow-400 shrink-0" />
                    <div>
                      <div className="text-yellow-400 font-medium text-sm mb-1">AI Insight</div>
                      <div className="text-white/80 text-sm">Late arrivals in the engineering team have increased by 12% this week. Consider reviewing the new shift schedule.</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 space-y-8"
          >
            <div>
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6">
                AI-Powered <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">Attendance</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Move beyond simple time-tracking. Apex HRMS analyzes attendance patterns to predict absenteeism and optimize shift planning dynamically.
              </p>
            </div>

            <div className="space-y-4">
              {features.map((feature, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="size-10 rounded-full bg-white/5 flex items-center justify-center text-yellow-400">
                    <feature.icon className="size-5" />
                  </div>
                  <span className="text-white/90 font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
