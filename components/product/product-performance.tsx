"use client";

import { motion } from "motion/react";
import { Target, TrendingUp, Award, BrainCircuit, Users } from "lucide-react";

export function ProductPerformance() {
  const metrics = [
    { title: "Goal Tracking", icon: Target },
    { title: "Performance Reviews", icon: Award },
    { title: "Employee Evaluation", icon: TrendingUp },
    { title: "Skill Analysis", icon: BrainCircuit },
    { title: "Manager Insights", icon: Users }
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#0a0a0f]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            AI Performance <span className="text-orange-400">Intelligence</span>
          </motion.h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Continuously evaluate employee performance using AI to identify skill gaps, track OKRs, and generate automated growth recommendations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {metrics.map((metric, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-[2rem] bg-white/5 border border-white/5 hover:border-orange-500/30 transition-colors flex flex-col items-center text-center"
            >
              <div className="size-14 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-400 mb-6">
                <metric.icon className="size-6" />
              </div>
              <h3 className="text-lg font-medium text-white mb-2">{metric.title}</h3>
            </motion.div>
          ))}

          {/* Large Highlight Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="md:col-span-3 p-8 rounded-[2rem] bg-gradient-to-r from-orange-500/20 to-rose-500/20 border border-orange-500/30 flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Growth Recommendations</h3>
              <p className="text-white/70 max-w-xl">
                Apex AI analyzes performance data to automatically suggest personalized training courses and career advancement paths for every employee.
              </p>
            </div>
            <div className="px-6 py-3 rounded-full bg-orange-500 text-white font-bold whitespace-nowrap shadow-lg shadow-orange-500/20">
              AI Generated Path
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
