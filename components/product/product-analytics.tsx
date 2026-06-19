"use client";

import { motion } from "motion/react";
import { BarChart3, TrendingDown, Users, CalendarDays, ArrowUpRight, Activity } from "lucide-react";

export function ProductAnalytics() {
  const cards = [
    { title: "Attrition Prediction", icon: TrendingDown, value: "Low Risk", color: "text-emerald-400" },
    { title: "Hiring Analytics", icon: Users, value: "+14%", color: "text-cyan-400" },
    { title: "Attendance Stats", icon: CalendarDays, value: "96%", color: "text-blue-400" },
    { title: "Productivity Metrics", icon: Activity, value: "High", color: "text-purple-400" }
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#050508]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-6">
                <BarChart3 className="size-4" />
                <span className="text-sm font-medium">Workforce Analytics</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6">
                Turn Data Into <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Decisions</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Executive dashboards with predictive insights. Anticipate turnover, measure department productivity, and optimize your workforce strategy before issues arise.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {cards.map((card, i) => (
                <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 flex flex-col gap-3 hover:bg-white/10 transition-colors">
                  <card.icon className={`size-5 ${card.color}`} />
                  <div>
                    <div className="text-white/50 text-sm mb-1">{card.title}</div>
                    <div className="text-xl font-bold text-white flex items-center gap-2">
                      {card.value}
                      <ArrowUpRight className={`size-4 ${card.color}`} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Visual Chart Mockup */}
            <div className="p-6 md:p-8 rounded-[3rem] bg-black/40 border border-white/10 backdrop-blur-xl relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10" />
              
              <div className="relative z-10 space-y-8">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-medium">Department Comparison</div>
                    <div className="text-sm text-white/50">Productivity vs Cost</div>
                  </div>
                  <BarChart3 className="size-6 text-cyan-400" />
                </div>

                <div className="flex items-end gap-4 h-48 border-b border-white/10 pb-4">
                  {[40, 70, 45, 90, 65].map((height, i) => (
                    <div key={i} className="flex-1 flex flex-col justify-end gap-2 group">
                      <motion.div 
                        initial={{ height: 0 }}
                        whileInView={{ height: `${height}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 1 }}
                        className="w-full bg-gradient-to-t from-cyan-500/50 to-blue-500 rounded-t-md relative"
                      >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 text-xs text-white font-medium bg-black/80 px-2 py-1 rounded transition-opacity">
                          {height}%
                        </div>
                      </motion.div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs text-white/50">
                  <span>Sales</span>
                  <span>Eng</span>
                  <span>Mktg</span>
                  <span>HR</span>
                  <span>Ops</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
