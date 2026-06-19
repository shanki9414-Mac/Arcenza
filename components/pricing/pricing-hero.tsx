"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import GradientButton from "../ui/hero-cta-button";

interface PricingHeroProps {
  isYearly: boolean;
  setIsYearly: (val: boolean) => void;
}

export function PricingHero({ isYearly, setIsYearly }: PricingHeroProps) {
  return (
    <section className="relative pt-40 pb-20 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#a855f7]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-white mb-6"
          >
            Simple Pricing For <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22d3ee] to-[#a855f7]">Modern HR Teams</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground mb-12 text-balance"
          >
            From attendance and payroll to AI recruitment, AI interviews, and workforce intelligence. Choose the plan that fits your business.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center gap-8"
          >
            {/* Toggle */}
            <div className="flex items-center gap-4">
              <span className={`text-sm font-medium transition-colors ${!isYearly ? "text-white" : "text-muted-foreground"}`}>Monthly</span>
              <button 
                onClick={() => setIsYearly(!isYearly)}
                className="relative w-16 h-8 rounded-full bg-white/10 border border-white/20 p-1 transition-colors hover:border-[#a855f7]/50"
              >
                <motion.div 
                  className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#22d3ee] to-[#a855f7]"
                  animate={{ x: isYearly ? 32 : 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </button>
              <div className="flex items-center gap-2">
                <span className={`text-sm font-medium transition-colors ${isYearly ? "text-white" : "text-muted-foreground"}`}>Yearly</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
                  Save 20%
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a href="#" className="w-full sm:w-auto">
                <GradientButton>
                  Start Free Trial
                  <ArrowRight className="size-4" />
                </GradientButton>
              </a>
              <a href="#" className="w-full sm:w-auto">
                <button className="w-full px-6 py-3 rounded-full border border-white/10 bg-white/5 text-white font-medium hover:bg-white/10 transition-colors">
                  Book Demo
                </button>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
