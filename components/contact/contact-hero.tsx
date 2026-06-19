"use client";

import { motion } from "motion/react";
import { ArrowRight, MessageCircle } from "lucide-react";
import GradientButton from "../ui/hero-cta-button";

export function ContactHero() {
  return (
    <section className="relative pt-40 pb-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#22d3ee]/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#6398f5]/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('/grid.svg')] bg-center opacity-10 pointer-events-none" />
      </div>

      {/* Floating AI Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {[...Array(15)].map((_, i) => {
          // Use pseudo-random values based on index to satisfy React purity
          const pseudoRandom = (seed: number) => (Math.sin(seed * 9999) * 10000) % 1;
          const r1 = Math.abs(pseudoRandom(i + 1));
          const r2 = Math.abs(pseudoRandom(i + 2));
          const r3 = Math.abs(pseudoRandom(i + 3));
          
          return (
            <motion.div
              key={i}
              className="absolute size-1.5 rounded-full bg-white/40"
              animate={{
                y: ["0%", "-100%", "0%"],
                x: [r1 * 100 - 50, r2 * 100 - 50, r3 * 100 - 50],
                opacity: [0.1, 0.8, 0.1],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 10 + r1 * 10,
                repeat: Infinity,
                ease: "linear",
                delay: r2 * 5,
              }}
              style={{
                top: `${r3 * 100}%`,
                left: `${r1 * 100}%`,
              }}
            />
          );
        })}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/80 mb-6"
          >
            <MessageCircle className="size-4 text-[#22d3ee]" />
            <span className="text-sm font-medium">Get in Touch</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-white mb-6"
          >
            Let&apos;s Transform Your HR <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22d3ee] via-[#6398f5] to-[#a855f7]">Operations With AI</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-12 text-balance max-w-2xl mx-auto"
          >
            From recruitment and AI interviews to payroll, attendance, and workforce analytics, Apex HRMS helps companies automate HR processes and save valuable time.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a href="#book-demo" className="w-full sm:w-auto">
              <GradientButton>
                Book a Demo
                <ArrowRight className="size-4" />
              </GradientButton>
            </a>
            <a href="#contact-sales" className="w-full sm:w-auto">
              <button className="w-full px-8 py-3 rounded-full border border-white/10 bg-white/5 text-white font-medium hover:bg-white/10 transition-colors">
                Talk to Sales
              </button>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
