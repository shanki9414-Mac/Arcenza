"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import GradientButton from "../ui/hero-cta-button";

export function ContactCta() {
  return (
    <section className="relative py-32 overflow-hidden bg-[#050508]">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-[#22d3ee]/20 to-[#6398f5]/20 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white mb-6">
            Ready To Build Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22d3ee] to-[#6398f5]">AI-Powered HR Department?</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-balance">
            Join businesses that are automating recruitment, payroll, attendance, and workforce management with Apex HRMS.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#book-demo" className="w-full sm:w-auto">
              <GradientButton>
                Book Demo
                <ArrowRight className="size-4" />
              </GradientButton>
            </a>
            <a href="#" className="w-full sm:w-auto">
              <button className="w-full px-6 py-3 rounded-full border border-white/10 bg-white/5 text-white font-medium hover:bg-white/10 transition-colors">
                Start Free Trial
              </button>
            </a>
            <a href="#contact-sales" className="w-full sm:w-auto mt-4 sm:mt-0">
              <button className="text-sm font-medium text-white/70 hover:text-white transition-colors">
                Contact Sales
              </button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
