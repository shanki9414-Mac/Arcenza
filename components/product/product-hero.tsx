"use client";

import { motion } from "motion/react";
import { ArrowRight, Play, BrainCircuit } from "lucide-react";
import GradientButton from "../ui/hero-cta-button";

export function ProductHero() {
  return (
    <section className="relative pt-40 pb-20 overflow-hidden bg-[#050508]">
      {/* Abstract Backgrounds */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-gradient-to-r from-[#a855f7]/20 to-[#22d3ee]/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/80 mb-6">
              <BrainCircuit className="size-4 text-[#a855f7]" />
              <span className="text-sm font-medium">Meet Your New HR Partner</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-white mb-6 leading-tight">
              Meet Apex HRMS: <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] via-[#6398f5] to-[#22d3ee]">Your AI-Powered HR Employee</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 text-balance">
              Apex HRMS is an intelligent AI employee that can recruit, interview, analyze, manage attendance, automate payroll, answer HR questions, and assist your workforce 24/7.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a href="#demo" className="w-full sm:w-auto">
                <GradientButton>
                  Book Demo
                  <ArrowRight className="size-4" />
                </GradientButton>
              </a>
              <a href="#trial" className="w-full sm:w-auto">
                <button className="w-full px-6 py-3 rounded-full border border-white/10 bg-white/5 text-white font-medium hover:bg-white/10 transition-colors">
                  Start Free Trial
                </button>
              </a>
              <a href="#tour" className="w-full sm:w-auto mt-2 sm:mt-0">
                <button className="flex items-center justify-center gap-2 text-sm font-medium text-white/70 hover:text-white transition-colors ml-4">
                  <Play className="size-4" fill="currentColor" />
                  Watch Product Tour
                </button>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Visual AI Brain / Dashboard Mockup */}
            <div className="relative aspect-square rounded-[3rem] bg-gradient-to-br from-white/10 to-transparent border border-white/10 backdrop-blur-3xl overflow-hidden shadow-2xl flex items-center justify-center">
              <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-20 pointer-events-none" />
              
              {/* AI Network visualization */}
              <BrainCircuit className="size-48 text-white/20 absolute" />
              
              {/* Floating elements */}
              <motion.div 
                animate={{ y: [-10, 10, -10] }} 
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 left-8 p-4 rounded-2xl bg-black/60 border border-white/10 backdrop-blur-md"
              >
                <div className="text-xs text-[#22d3ee] font-medium mb-1">Recruitment</div>
                <div className="text-lg text-white font-bold">342 Candidates Screened</div>
              </motion.div>

              <motion.div 
                animate={{ y: [10, -10, 10] }} 
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-1/4 right-8 p-4 rounded-2xl bg-black/60 border border-white/10 backdrop-blur-md"
              >
                <div className="text-xs text-[#a855f7] font-medium mb-1">Payroll Status</div>
                <div className="text-lg text-white font-bold">100% Automated</div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
