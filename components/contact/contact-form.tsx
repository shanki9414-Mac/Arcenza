"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Loader2, CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    // Simulate network request
    setTimeout(() => {
      setStatus("success");
      setTimeout(() => setStatus("idle"), 5000); // Reset after 5s
    }, 2000);
  };

  return (
    <section id="contact-sales" className="relative py-24 overflow-hidden">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative p-8 md:p-12 rounded-[2.5rem] bg-[#0a0a0f] border border-white/10 backdrop-blur-xl shadow-2xl"
        >
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#6398f5]/5 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="text-3xl font-semibold text-white mb-2">Send Us A Message</h2>
            <p className="text-muted-foreground mb-8">Fill out the form below and our sales team will get back to you shortly.</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Full Name</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-[#6398f5]/50 focus:bg-white/10 transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Company Name</label>
                  <input required type="text" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-[#6398f5]/50 focus:bg-white/10 transition-colors" placeholder="Acme Inc." />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Email Address</label>
                  <input required type="email" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-[#6398f5]/50 focus:bg-white/10 transition-colors" placeholder="john@company.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Phone Number</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-[#6398f5]/50 focus:bg-white/10 transition-colors" placeholder="+1 (555) 000-0000" />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Country</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#6398f5]/50 focus:bg-white/10 transition-colors appearance-none">
                    <option value="us" className="bg-[#0a0a0f]">United States</option>
                    <option value="uk" className="bg-[#0a0a0f]">United Kingdom</option>
                    <option value="in" className="bg-[#0a0a0f]">India</option>
                    <option value="other" className="bg-[#0a0a0f]">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Company Size</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#6398f5]/50 focus:bg-white/10 transition-colors appearance-none">
                    <option value="1-50" className="bg-[#0a0a0f]">1-50</option>
                    <option value="51-200" className="bg-[#0a0a0f]">51-200</option>
                    <option value="201-500" className="bg-[#0a0a0f]">201-500</option>
                    <option value="500+" className="bg-[#0a0a0f]">500+</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Interested Plan</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#6398f5]/50 focus:bg-white/10 transition-colors appearance-none">
                    <option value="basic" className="bg-[#0a0a0f]">Basic HRMS</option>
                    <option value="starter" className="bg-[#0a0a0f]">AI Starter</option>
                    <option value="enterprise" className="bg-[#0a0a0f]">AI Enterprise</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Subject</label>
                <input required type="text" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-[#6398f5]/50 focus:bg-white/10 transition-colors" placeholder="How can we help you?" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Message</label>
                <textarea required rows={4} className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-[#6398f5]/50 focus:bg-white/10 transition-colors resize-none" placeholder="Tell us more about your needs..." />
              </div>

              <div className="flex items-start gap-3">
                <input required type="checkbox" id="privacy" className="mt-1 size-4 rounded border-white/20 bg-white/5 accent-[#6398f5]" />
                <label htmlFor="privacy" className="text-sm text-muted-foreground">
                  I agree to the <a href="#" className="text-white hover:underline">Privacy Policy</a> and consent to having this website store my submitted information so they can respond to my inquiry.
                </label>
              </div>

              <button 
                type="submit" 
                disabled={status !== "idle"}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#6398f5] text-white font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                <AnimatePresence mode="wait">
                  {status === "idle" && (
                    <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                      Send Message <Send className="size-4" />
                    </motion.div>
                  )}
                  {status === "loading" && (
                    <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <Loader2 className="size-5 animate-spin" />
                    </motion.div>
                  )}
                  {status === "success" && (
                    <motion.div key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                      Message Sent <CheckCircle2 className="size-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
