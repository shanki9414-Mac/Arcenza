"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import GradientButton from "../ui/hero-cta-button";

export function FinalCta() {
  return (
    <section className="relative py-32 overflow-hidden bg-[#050508]">
      {/* Dynamic Backgrounds matching Hero styling */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-[#22d3ee]/20 via-[#6398f5]/20 to-[#a855f7]/20 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto rounded-[3rem] p-8 md:p-16 text-center relative overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl"
        >
          {/* Inner Glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
          
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white mb-6">
            Let AI Manage Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22d3ee] via-[#6398f5] to-[#a855f7]">Entire HR Operation</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-balance">
            From hiring and interviews to attendance, payroll, analytics, and employee management, Apex HRMS acts as a complete AI-powered HR ecosystem.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#" className="w-full sm:w-auto">
              <GradientButton>
                Start Free Trial
                <ArrowRight className="size-4" />
              </GradientButton>
            </a>
            <a href="#" className="w-full sm:w-auto">
              <button className="w-full px-6 py-3 rounded-full border border-white/10 bg-white/5 text-white font-medium hover:bg-white/10 transition-colors">
                Book Consultation
              </button>
            </a>
          </div>
          
          <p className="text-sm text-muted-foreground mt-8">
            No credit card required. Request a demo to see it in action.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
