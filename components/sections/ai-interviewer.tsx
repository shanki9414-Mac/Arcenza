"use client";

import { motion } from "motion/react";
import { Mic, Video, MessageSquare, AudioWaveform, Activity, Play } from "lucide-react";

export function AiInterviewer() {
  return (
    <section className="relative py-32 overflow-hidden bg-[#050508]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Visual Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex-1 w-full max-w-xl relative"
          >
            {/* Background decorative blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-tr from-[#6398f5]/20 to-[#22d3ee]/20 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="relative rounded-3xl bg-[#0a0a0f] border border-white/10 shadow-2xl overflow-hidden aspect-video">
              {/* Interview Screen Mockup */}
              <div className="absolute inset-0 flex flex-col">
                <div className="h-12 border-b border-white/10 flex items-center px-4 justify-between bg-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <div className="size-3 rounded-full bg-red-500" />
                    <span className="text-xs text-white/50 font-medium tracking-wider">REC</span>
                  </div>
                  <div className="flex items-center gap-4 text-white/50">
                    <Mic className="size-4" />
                    <Video className="size-4" />
                  </div>
                </div>

                <div className="flex-1 relative flex items-center justify-center bg-gradient-to-b from-[#0a0a0f] to-[#1a1a24]">
                  {/* AI Avatar / Voice Visualizer */}
                  <div className="relative flex items-center justify-center">
                    <div className="absolute inset-0 bg-[#22d3ee]/20 rounded-full blur-xl animate-pulse" />
                    <div className="relative size-32 rounded-full border border-white/10 bg-[#050508] flex items-center justify-center overflow-hidden">
                      <motion.div 
                        animate={{ height: ["20%", "80%", "40%", "100%", "20%"] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        className="w-1 bg-[#22d3ee] rounded-full mx-1"
                      />
                      <motion.div 
                        animate={{ height: ["40%", "100%", "20%", "80%", "40%"] }}
                        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                        className="w-1 bg-[#6398f5] rounded-full mx-1"
                      />
                      <motion.div 
                        animate={{ height: ["80%", "30%", "100%", "50%", "80%"] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                        className="w-1 bg-[#a855f7] rounded-full mx-1"
                      />
                      <motion.div 
                        animate={{ height: ["50%", "90%", "30%", "100%", "50%"] }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                        className="w-1 bg-[#22d3ee] rounded-full mx-1"
                      />
                    </div>
                  </div>

                  {/* Captions */}
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[80%] text-center">
                    <p className="text-white text-lg font-medium tracking-wide">
                      &quot;Could you describe your experience with scalable system design?&quot;
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Evaluation Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              viewport={{ once: true }}
              className="absolute -bottom-8 -right-8 p-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl w-64"
            >
              <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
                <span className="text-white text-sm font-medium">Real-time Score</span>
                <span className="text-[#22d3ee] font-bold">9.2/10</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-muted-foreground">Technical</span>
                  <div className="flex-1 ml-4 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-[#22d3ee] w-[95%]" />
                  </div>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-muted-foreground">Communication</span>
                  <div className="flex-1 ml-4 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-[#6398f5] w-[85%]" />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex-1 space-y-8 lg:pl-12"
          >
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white">
              AI Can Conduct <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22d3ee] to-[#6398f5]">Interviews</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Apex HRMS includes an AI interviewer capable of conducting preliminary interviews, evaluating responses, scoring candidates, and generating detailed feedback reports.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {[
                { icon: AudioWaveform, title: "Voice Interviews" },
                { icon: Video, title: "Video Interviews" },
                { icon: Activity, title: "Candidate Scoring" },
                { icon: MessageSquare, title: "AI Feedback Reports" },
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.08] transition-colors">
                  <div className="p-2 rounded-lg bg-[#22d3ee]/10 text-[#22d3ee]">
                    <feature.icon className="size-5" />
                  </div>
                  <span className="text-sm font-medium text-white">{feature.title}</span>
                </div>
              ))}
            </div>

            <button className="flex items-center gap-2 text-sm font-semibold text-white mt-8 group">
              <span className="group-hover:text-[#22d3ee] transition-colors">See how it works</span>
              <div className="p-1 rounded-full bg-white/10 group-hover:bg-[#22d3ee]/20 transition-colors">
                <Play className="size-3 fill-current group-hover:text-[#22d3ee] transition-colors" />
              </div>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
