"use client";

import { motion } from "motion/react";
import { ArrowRight, Bot } from "lucide-react";
import GradientButton from "../ui/hero-cta-button";

export function ProductCta() {
  return (
    <section className="relative py-40 overflow-hidden bg-[#050508]">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-[#a855f7]/20 to-[#22d3ee]/20 rounded-full blur-[120px] pointer-events-none" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto p-12 md:p-20 rounded-[3rem] bg-black/40 border border-white/10 backdrop-blur-xl text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-20" />
          
          <div className="relative z-10">
            <div className="inline-flex items-center justify-center size-20 rounded-3xl bg-gradient-to-br from-[#a855f7] to-[#22d3ee] mb-8 shadow-2xl">
              <Bot className="size-10 text-white" />
            </div>

            <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white mb-6">
              Hire Your First <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] to-[#22d3ee]">AI HR Employee Today</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-10 text-balance">
              Recruit, interview, manage attendance, process payroll, analyze workforce data, and automate operations with Apex HRMS.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#trial" className="w-full sm:w-auto">
                <GradientButton>
                  Start Free Trial
                  <ArrowRight className="size-4" />
                </GradientButton>
              </a>
              <a href="/contact#book-demo" className="w-full sm:w-auto">
                <button className="w-full px-8 py-4 rounded-full border border-white/20 bg-white/10 text-white font-medium hover:bg-white/20 transition-colors">
                  Book Demo
                </button>
              </a>
              <a href="/contact" className="w-full sm:w-auto mt-4 sm:mt-0">
                <button className="text-sm font-medium text-white/70 hover:text-white transition-colors ml-4">
                  Talk To Sales
                </button>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
