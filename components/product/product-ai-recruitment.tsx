"use client";

import { motion } from "motion/react";
import { FileSearch, Sparkles, CheckCircle2, TrendingDown, Users, Zap } from "lucide-react";

export function ProductAiRecruitment() {
  const features = [
    "Resume Parsing",
    "Candidate Matching",
    "Skill Analysis",
    "Experience Evaluation",
    "Job Fit Scoring",
    "Smart Recommendations",
    "Automated Screening"
  ];

  const benefits = [
    { text: "Reduce hiring time by 70%", icon: TrendingDown, color: "text-emerald-400" },
    { text: "Process thousands of resumes instantly", icon: Zap, color: "text-amber-400" },
    { text: "Identify best candidates automatically", icon: Users, color: "text-blue-400" }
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
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22d3ee]/10 border border-[#22d3ee]/20 text-[#22d3ee] mb-6">
                <FileSearch className="size-4" />
                <span className="text-sm font-medium">AI Recruitment Engine</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6">
                AI Finds The Best <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22d3ee] to-[#6398f5]">Talent Automatically</span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, i) => (
                <div key={i} className="flex items-center gap-3 text-white/80">
                  <CheckCircle2 className="size-5 text-[#22d3ee] shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-white/10 space-y-4">
              {benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className={`p-2 rounded-xl bg-white/5 ${benefit.color}`}>
                    <benefit.icon className="size-5" />
                  </div>
                  <span className="text-white font-medium">{benefit.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Visual Side */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-[#22d3ee]/20 to-[#6398f5]/20 rounded-[3rem] blur-3xl pointer-events-none" />
            
            <div className="relative p-6 md:p-8 rounded-[3rem] bg-[#0a0a0f]/80 border border-white/10 backdrop-blur-xl shadow-2xl">
              <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                <div className="text-white font-medium">Candidate Match Score</div>
                <Sparkles className="size-5 text-[#22d3ee]" />
              </div>

              <div className="space-y-4">
                {[
                  { name: "Sarah Jenkins", role: "Senior Frontend Engineer", score: 98, color: "bg-emerald-500" },
                  { name: "Michael Chen", role: "React Developer", score: 92, color: "bg-emerald-400" },
                  { name: "David Miller", role: "UI/UX Developer", score: 85, color: "bg-yellow-400" },
                  { name: "Emma Watson", role: "Junior Developer", score: 64, color: "bg-red-400" }
                ].map((candidate, i) => (
                  <motion.div 
                    key={i}
                    initial={{ width: 0, opacity: 0 }}
                    whileInView={{ width: "100%", opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2, duration: 0.8 }}
                    className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5"
                  >
                    <div className="flex items-center gap-4">
                      <div className="size-10 rounded-full bg-gradient-to-br from-white/10 to-transparent flex items-center justify-center text-white font-semibold border border-white/10">
                        {candidate.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-white font-medium">{candidate.name}</div>
                        <div className="text-xs text-muted-foreground">{candidate.role}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-2 rounded-full bg-white/10 hidden sm:block overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${candidate.score}%` }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.2 + 0.5, duration: 1 }}
                          className={`h-full rounded-full ${candidate.color}`}
                        />
                      </div>
                      <div className="text-white font-bold">{candidate.score}%</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
