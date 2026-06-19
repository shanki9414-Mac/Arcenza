"use client";

import { motion } from "motion/react";
import { Search, UserCheck, Star, Zap } from "lucide-react";

export function AiRecruitment() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const candidates = [
    { name: "Sarah Jenkins", role: "Senior Frontend Developer", match: "98%", score: 9.5 },
    { name: "Michael Chen", role: "React Engineer", match: "94%", score: 8.9 },
    { name: "Emily Rodriguez", role: "UI/UX Designer", match: "91%", score: 8.5 },
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#050508]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex-1 space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white">
              Find the Best Candidates <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6398f5] to-[#a855f7]">Automatically</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              The AI recruitment engine scans applications, evaluates profiles, matches skills with job requirements, and identifies top candidates instantly.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {['Candidate ranking', 'Skill matching', 'Experience evaluation', 'Smart recommendations'].map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex items-center justify-center size-8 rounded-full bg-[#6398f5]/10 text-[#6398f5]">
                    <Zap className="size-4" />
                  </div>
                  <span className="text-sm text-gray-300 font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Visual Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex-1 w-full max-w-xl"
          >
            <div className="relative p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm overflow-hidden">
              {/* Scanning Animation overlay */}
              <motion.div 
                animate={{ y: ["0%", "100%", "0%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-transparent via-[#6398f5]/20 to-transparent pointer-events-none border-b border-[#6398f5]/50 z-10"
              />

              <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <Search className="size-5 text-[#6398f5]" />
                  <span className="text-white font-medium">Scanning 2,491 resumes...</span>
                </div>
                <span className="text-xs font-semibold px-3 py-1 bg-[#6398f5]/20 text-[#6398f5] rounded-full">Top Matches</span>
              </div>

              <div className="space-y-4">
                {candidates.map((candidate, i) => (
                  <motion.div 
                    key={i}
                    variants={itemVariants}
                    className="flex items-center justify-between p-4 rounded-2xl bg-[#050508]/50 border border-white/5 hover:border-[#6398f5]/30 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="size-12 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 flex items-center justify-center">
                        <UserCheck className="size-5 text-gray-400" />
                      </div>
                      <div>
                        <h4 className="text-white font-medium">{candidate.name}</h4>
                        <p className="text-sm text-muted-foreground">{candidate.role}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-[#22d3ee] justify-end mb-1">
                        <Star className="size-3 fill-current" />
                        <span className="text-sm font-semibold">{candidate.match} Match</span>
                      </div>
                      <span className="text-xs text-muted-foreground">Score: {candidate.score}/10</span>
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
