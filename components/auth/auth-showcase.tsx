"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BrainCircuit, Search, DollarSign, MessageSquare, BarChart3 } from "lucide-react";

export function AuthShowcase() {
  const cards = [
    {
      title: "AI Recruitment",
      desc: "AI automatically screens and ranks candidates.",
      icon: Search,
      color: "from-blue-500 to-cyan-500",
      textColor: "text-cyan-400"
    },
    {
      title: "AI Interview Agent",
      desc: "Conduct intelligent candidate interviews.",
      icon: BrainCircuit,
      color: "from-purple-500 to-pink-500",
      textColor: "text-pink-400"
    },
    {
      title: "AI Payroll Automation",
      desc: "Generate payroll without manual effort.",
      icon: DollarSign,
      color: "from-emerald-500 to-teal-500",
      textColor: "text-emerald-400"
    },
    {
      title: "AI HR Assistant",
      desc: "Ask HR questions and get instant answers.",
      icon: MessageSquare,
      color: "from-orange-500 to-red-500",
      textColor: "text-orange-400"
    },
    {
      title: "Workforce Analytics",
      desc: "Transform HR data into actionable insights.",
      icon: BarChart3,
      color: "from-indigo-500 to-purple-500",
      textColor: "text-indigo-400"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % cards.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [cards.length]);

  return (
    <div className="w-full h-full relative overflow-hidden bg-[#050508] hidden lg:flex flex-col justify-center items-center p-12">
      {/* Dynamic Background Gradients */}
      <div className="absolute inset-0 z-0 opacity-30">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 2 }}
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br ${cards[currentIndex].color} rounded-full blur-[120px]`}
          />
        </AnimatePresence>
      </div>

      {/* Floating Particles (Deterministic to avoid React impurity errors) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => {
          const pseudoRandom = (seed: number) => (Math.sin(seed * 9999) * 10000) % 1;
          const r1 = Math.abs(pseudoRandom(i + 1));
          const r2 = Math.abs(pseudoRandom(i + 2));
          const r3 = Math.abs(pseudoRandom(i + 3));
          
          return (
            <motion.div
              key={i}
              className="absolute size-1 rounded-full bg-white/20"
              animate={{
                y: ["0%", "-100%", "0%"],
                x: [r1 * 100 - 50, r2 * 100 - 50, r3 * 100 - 50],
                opacity: [0.1, 0.6, 0.1],
              }}
              transition={{
                duration: 15 + r1 * 15,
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

      <div className="relative z-10 w-full max-w-lg">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-white/80 mb-6">
            <BrainCircuit className="size-4" />
            <span className="text-sm font-medium">Welcome to your AI HR Employee</span>
          </div>
        </motion.div>

        {/* Rotating Cards */}
        <div className="relative h-64 perspective-[1000px]">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 50, rotateX: 10 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -50, rotateX: -10 }}
              transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
              className="absolute inset-0 p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-2xl shadow-2xl flex flex-col justify-center items-center text-center"
            >
              <div className={`p-4 rounded-2xl bg-white/5 border border-white/10 mb-6 ${cards[currentIndex].textColor}`}>
                {(() => {
                  const Icon = cards[currentIndex].icon;
                  return <Icon className="size-8" />;
                })()}
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                {cards[currentIndex].title}
              </h3>
              <p className="text-lg text-white/60">
                {cards[currentIndex].desc}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {cards.map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 rounded-full transition-all duration-500 ${i === currentIndex ? "w-8 bg-white" : "w-2 bg-white/20"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
