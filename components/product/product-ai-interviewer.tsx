"use client";

import { motion } from "motion/react";
import { Mic, Video, MessageSquareText, CheckCircle2 } from "lucide-react";

export function ProductAiInterviewer() {
  return (
    <section className="relative py-32 overflow-hidden bg-[#050508]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Visual AI Interviewer */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#a855f7]/20 to-pink-500/20 rounded-[3rem] blur-3xl pointer-events-none" />
            
            <div className="relative aspect-[4/3] rounded-[3rem] bg-black/40 border border-white/10 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col">
              {/* Header */}
              <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="size-10 rounded-full bg-gradient-to-br from-[#a855f7] to-pink-500 p-0.5">
                      <div className="size-full rounded-full bg-black flex items-center justify-center">
                        <Video className="size-4 text-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-0 right-0 size-3 bg-emerald-500 rounded-full border-2 border-black" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">AI Interviewer</div>
                    <div className="text-xs text-emerald-400">Active Session</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="p-2 rounded-lg bg-white/5 text-white/50"><Mic className="size-4" /></div>
                </div>
              </div>

              {/* Main Video Area */}
              <div className="flex-1 relative flex items-center justify-center">
                {/* Voice waves animation */}
                <div className="flex items-center gap-1">
                  {[...Array(7)].map((_, i) => (
                    <motion.div 
                      key={i}
                      animate={{ height: ["10px", "40px", "10px"] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                      className="w-2 rounded-full bg-gradient-to-t from-[#a855f7] to-pink-500"
                    />
                  ))}
                </div>
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-black/60 border border-white/10 backdrop-blur-md">
                  <p className="text-sm text-white/90">
                    <span className="text-[#a855f7] font-bold">AI:</span> &quot;Can you describe a time when you optimized a React application for performance?&quot;
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8 order-1 lg:order-2"
          >
            <div>
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6">
                AI Can Conduct <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] to-pink-500">Interviews</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Apex HRMS includes a virtual AI interviewer. It engages candidates, evaluates technical knowledge, and generates comprehensive scorecards autonomously.
              </p>
            </div>

            <div className="space-y-4 border-l-2 border-white/10 pl-6">
              {[
                "Ask Role-Specific Questions",
                "Evaluate Answers in Real-time",
                "Score Candidate Confidence",
                "Generate Detailed Reports",
                "Recommend Best Candidates"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-white/80">
                  <CheckCircle2 className="size-5 text-[#a855f7] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-6 flex gap-4">
              <div className="flex-1 p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center text-center gap-2">
                <Mic className="size-6 text-white/50" />
                <span className="text-sm font-medium text-white/80">Voice</span>
              </div>
              <div className="flex-1 p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center text-center gap-2">
                <Video className="size-6 text-white/50" />
                <span className="text-sm font-medium text-white/80">Video</span>
              </div>
              <div className="flex-1 p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center text-center gap-2">
                <MessageSquareText className="size-6 text-white/50" />
                <span className="text-sm font-medium text-white/80">Text</span>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
