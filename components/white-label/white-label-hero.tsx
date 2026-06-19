"use client";

import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { Rocket, ArrowDown, ExternalLink, PlayCircle } from "lucide-react";
import GradientButton from "../ui/hero-cta-button";

export function WhiteLabelHero() {
  const brands = [
    { name: "Apex HRMS", color: "from-[#a855f7] to-[#22d3ee]", text: "text-white" },
    { name: "Your Brand Logo", color: "from-white/20 to-white/5", text: "text-white/50" },
    { name: "Your SaaS Company", color: "from-emerald-400 to-teal-500", text: "text-white" }
  ];

  const [brandIndex, setBrandIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setBrandIndex((prev) => (prev + 1) % brands.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [brands.length]);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-32 pb-20 overflow-hidden bg-[#050508]">
      {/* Abstract Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-[#a855f7]/20 to-transparent rounded-full blur-[100px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-gradient-to-tl from-[#22d3ee]/20 to-transparent rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-20 mask-image:linear-gradient(to_bottom,white,transparent)" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80 backdrop-blur-md">
              <Rocket className="size-4 text-[#22d3ee]" />
              <span className="text-sm font-medium">Launch Your Own AI HRMS Business</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1]">
              Start Your Own <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] to-[#22d3ee]">
                AI HRMS Company
              </span><br />
              In Days
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed max-w-xl text-balance">
              Get a fully white-labeled AI-powered HRMS platform under your own brand name. Sell subscriptions, onboard clients, generate recurring revenue, and build your SaaS business without writing a single line of code.
            </p>

            <div className="flex flex-col sm:flex-row items-start gap-4">
              <a href="#pricing">
                <GradientButton>
                  Launch My Brand
                  <Rocket className="size-4" />
                </GradientButton>
              </a>
              <a href="/contact#book-demo">
                <button className="px-8 py-4 rounded-full border border-white/20 bg-white/5 text-white font-medium hover:bg-white/10 transition-colors flex items-center gap-2 backdrop-blur-sm">
                  Book Strategy Call
                  <ExternalLink className="size-4" />
                </button>
              </a>
              <a href="#demo">
                <button className="px-8 py-4 rounded-full text-white/70 font-medium hover:text-white transition-colors flex items-center gap-2">
                  <PlayCircle className="size-5" />
                  Watch Demo
                </button>
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Transformation Visual */}
            <div className="p-8 md:p-12 rounded-[3rem] bg-black/40 border border-white/10 backdrop-blur-2xl shadow-2xl relative overflow-hidden flex flex-col items-center text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
              
              <div className="relative z-10 w-full max-w-sm space-y-8">
                <h3 className="text-lg font-medium text-white/50 mb-8">White Label Transformation</h3>
                
                <div className="h-64 relative perspective-[1000px] flex items-center justify-center">
                  <AnimatePresence mode="popLayout">
                    <motion.div
                      key={brandIndex}
                      initial={{ opacity: 0, y: 50, rotateX: -20 }}
                      animate={{ opacity: 1, y: 0, rotateX: 0 }}
                      exit={{ opacity: 0, y: -50, rotateX: 20 }}
                      transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                      className={`absolute inset-x-0 mx-auto p-6 rounded-2xl bg-gradient-to-br ${brands[brandIndex].color} border border-white/20 shadow-xl`}
                    >
                      <span className={`text-2xl font-bold tracking-tight ${brands[brandIndex].text}`}>
                        {brands[brandIndex].name}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex flex-col items-center gap-2 opacity-50">
                  <ArrowDown className="size-6 text-[#22d3ee] animate-bounce" />
                </div>

                {/* Animated Revenue Counter */}
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-sm text-white/50 mb-2">Monthly Recurring Revenue</div>
                  <div className="text-4xl font-bold text-emerald-400 font-mono flex items-center justify-center gap-1">
                    $ <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        key={brandIndex}
                      >
                        {brandIndex === 0 ? "0" : brandIndex === 1 ? "..." : "49,500"}
                      </motion.span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
