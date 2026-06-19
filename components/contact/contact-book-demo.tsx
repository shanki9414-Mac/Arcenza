"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar as CalendarIcon, Clock, Loader2, CheckCircle2 } from "lucide-react";

export function ContactBookDemo() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    // Simulate network request
    setTimeout(() => {
      setStatus("success");
      setTimeout(() => setStatus("idle"), 5000);
    }, 2000);
  };

  return (
    <section id="book-demo" className="relative py-24 overflow-hidden bg-[#0a0a0f]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Text & Mock Calendar */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6">
                Schedule Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] to-[#6398f5]">Personalized Demo</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                See how Apex HRMS can automate hiring, attendance, payroll, and workforce management using AI.
              </p>
            </div>

            {/* Mock Calendar UI */}
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hidden md:block relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#a855f7]/20 rounded-full blur-[50px] group-hover:scale-150 transition-transform duration-700" />
              <div className="flex items-center justify-between mb-6">
                <div className="font-medium text-white">Select a Date</div>
                <div className="flex gap-2">
                  <div className="size-8 rounded-full bg-white/10 flex items-center justify-center text-xs text-white/50">&lt;</div>
                  <div className="size-8 rounded-full bg-white/10 flex items-center justify-center text-xs text-white/50">&gt;</div>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-2 text-center text-xs text-white/40 mb-2">
                {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(d => <div key={d}>{d}</div>)}
              </div>
              <div className="grid grid-cols-7 gap-2">
                {[...Array(30)].map((_, i) => (
                  <div 
                    key={i} 
                    className={`aspect-square rounded-full flex items-center justify-center text-sm ${
                      i === 14 
                        ? "bg-gradient-to-r from-[#a855f7] to-[#6398f5] text-white font-bold" 
                        : "text-white/70 hover:bg-white/10 cursor-pointer"
                    }`}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-xl relative"
          >
            <div className="absolute top-0 right-0 p-6 opacity-20">
              <CalendarIcon className="size-24 text-white" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Name</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-[#a855f7]/50 focus:bg-black/60 transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Company Name</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-[#a855f7]/50 focus:bg-black/60 transition-colors" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Email</label>
                  <input required type="email" className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-[#a855f7]/50 focus:bg-black/60 transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Phone</label>
                  <input required type="tel" className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-[#a855f7]/50 focus:bg-black/60 transition-colors" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Number Of Employees</label>
                <select className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#a855f7]/50 focus:bg-black/60 transition-colors appearance-none">
                  <option value="1-50" className="bg-[#0a0a0f]">1-50</option>
                  <option value="51-200" className="bg-[#0a0a0f]">51-200</option>
                  <option value="201-500" className="bg-[#0a0a0f]">201-500</option>
                  <option value="500+" className="bg-[#0a0a0f]">500+</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80 flex items-center gap-2"><CalendarIcon className="size-4" /> Preferred Date</label>
                  <input required type="date" className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#a855f7]/50 focus:bg-black/60 transition-colors [color-scheme:dark]" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80 flex items-center gap-2"><Clock className="size-4" /> Preferred Time</label>
                  <input required type="time" className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#a855f7]/50 focus:bg-black/60 transition-colors [color-scheme:dark]" />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={status !== "idle"}
                className="w-full mt-4 py-4 rounded-xl bg-gradient-to-r from-[#a855f7] to-[#6398f5] text-white font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                <AnimatePresence mode="wait">
                  {status === "idle" && (
                    <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      Book My Demo
                    </motion.div>
                  )}
                  {status === "loading" && (
                    <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <Loader2 className="size-5 animate-spin" />
                    </motion.div>
                  )}
                  {status === "success" && (
                    <motion.div key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                      Demo Scheduled <CheckCircle2 className="size-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
