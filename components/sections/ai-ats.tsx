"use client";

import { motion } from "motion/react";
import { FileText, Filter, CheckCircle2, ChevronRight, BarChart3 } from "lucide-react";

export function AiAts() {
  return (
    <section className="relative py-32 overflow-hidden bg-[#050508]">
      {/* Background gradients */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#22d3ee]/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#a855f7]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-purple-400 mb-6"
          >
            <Filter className="size-4" />
            <span className="text-sm font-medium">Smart Applicant Tracking</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white mb-6"
          >
            AI ATS That Shortlists Resumes <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] to-[#22d3ee]">For You</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            The intelligent ATS automatically reviews thousands of resumes and highlights the most suitable candidates. Stop manually filtering and let AI find your next great hire.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Dashboard Left Column */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
              <h3 className="text-white font-medium mb-6 flex items-center gap-2">
                <BarChart3 className="size-5 text-[#a855f7]" />
                Hiring Pipeline
              </h3>
              <div className="space-y-4">
                {[
                  { label: "Total Applications", count: "1,248", color: "bg-blue-500/20 text-blue-400" },
                  { label: "AI Screened", count: "1,248", color: "bg-purple-500/20 text-purple-400" },
                  { label: "Shortlisted", count: "42", color: "bg-emerald-500/20 text-emerald-400" },
                  { label: "Interviewing", count: "12", color: "bg-amber-500/20 text-amber-400" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{item.label}</span>
                    <span className={`text-sm font-semibold px-2 py-1 rounded-md ${item.color}`}>
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#a855f7]/10 to-transparent border border-[#a855f7]/20 backdrop-blur-md">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#a855f7]/20 rounded-xl text-[#a855f7]">
                  <FileText className="size-6" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Resume Parsing</h4>
                  <p className="text-sm text-muted-foreground">Extracts skills, experience, and education instantly.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Dashboard Main View */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 p-6 rounded-3xl bg-[#0a0a0f] border border-white/10 shadow-2xl relative overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/5">
              <div>
                <h3 className="text-lg font-semibold text-white">Recommended Candidates</h3>
                <p className="text-sm text-muted-foreground">Based on AI Skill Gap Analysis</p>
              </div>
              <div className="flex gap-2">
                <div className="px-3 py-1.5 text-xs font-medium bg-white/5 text-white rounded-lg border border-white/10">Senior Role</div>
                <div className="px-3 py-1.5 text-xs font-medium bg-[#22d3ee]/10 text-[#22d3ee] rounded-lg border border-[#22d3ee]/20">Engineering</div>
              </div>
            </div>

            {/* List */}
            <div className="space-y-4">
              {[
                { name: "Alex Morgan", match: "99%", skills: ["React", "Node.js", "System Design"], status: "Auto-Shortlisted" },
                { name: "David Kim", match: "95%", skills: ["TypeScript", "AWS", "GraphQL"], status: "Auto-Shortlisted" },
                { name: "Jessica Lee", match: "88%", skills: ["Vue", "Python", "Docker"], status: "Review Suggested" },
              ].map((candidate, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ scale: 1.01 }}
                  className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.04] transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="size-10 rounded-full bg-gradient-to-tr from-purple-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
                        {candidate.name.charAt(0)}
                      </div>
                      {candidate.match === "99%" && (
                        <div className="absolute -bottom-1 -right-1 size-4 bg-[#0a0a0f] rounded-full flex items-center justify-center">
                          <CheckCircle2 className="size-3 text-[#22d3ee]" />
                        </div>
                      )}
                    </div>
                    <div>
                      <h4 className="text-white font-medium">{candidate.name}</h4>
                      <div className="flex gap-2 mt-1">
                        {candidate.skills.map((skill, j) => (
                          <span key={j} className="text-[10px] px-2 py-0.5 rounded border border-white/10 text-muted-foreground bg-black/50">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="text-[#a855f7] font-semibold text-sm">{candidate.match}</div>
                      <div className="text-xs text-muted-foreground">{candidate.status}</div>
                    </div>
                    <ChevronRight className="size-5 text-gray-500" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
