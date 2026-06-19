"use client";

import { motion } from "motion/react";
import { ArrowRight, Briefcase } from "lucide-react";
import GradientButton from "../ui/hero-cta-button";

export function WhiteLabelCta() {
  return (
    <section className="relative py-40 overflow-hidden bg-[#0a0a0f]">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-full blur-[120px] pointer-events-none" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto p-12 md:p-20 rounded-[3rem] bg-black/40 border border-white/10 backdrop-blur-xl text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10" />
          
          <div className="relative z-10">
            <div className="inline-flex items-center justify-center size-24 rounded-3xl bg-gradient-to-br from-emerald-400 to-teal-500 mb-8 shadow-[0_0_50px_rgba(52,211,153,0.3)]">
              <Briefcase className="size-12 text-white" />
            </div>

            <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white mb-6 text-balance">
              Your Brand. Your Customers. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] to-[#22d3ee]">Your Pricing. Your Profit.</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-10 text-balance">
              Launch your own AI HRMS company and start building predictable recurring SaaS revenue without spending years developing software.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#pricing" className="w-full sm:w-auto">
                <GradientButton>
                  Launch My SaaS Brand
                  <ArrowRight className="size-4" />
                </GradientButton>
              </a>
              <a href="/contact#book-demo" className="w-full sm:w-auto">
                <button className="w-full px-8 py-4 rounded-full border border-white/20 bg-white/10 text-white font-medium hover:bg-white/20 transition-colors backdrop-blur-sm">
                  Book Strategy Call
                </button>
              </a>
              <a href="#demo" className="w-full sm:w-auto mt-4 sm:mt-0">
                <button className="text-sm font-medium text-white/70 hover:text-white transition-colors ml-4">
                  Get White Label Demo
                </button>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
