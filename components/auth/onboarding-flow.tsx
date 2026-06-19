"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Building2, Users, MailPlus, Bot, Check, ArrowRight, Loader2, Play, BrainCircuit } from "lucide-react";

export function OnboardingFlow() {
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const steps = [
    { id: 1, title: "Company Details", icon: Building2 },
    { id: 2, title: "Team Setup", icon: Users },
    { id: 3, title: "Invite Employees", icon: MailPlus },
    { id: 4, title: "Activate AI", icon: Bot }
  ];

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
    else handleComplete();
  };

  const handleComplete = () => {
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setTimeout(() => {
        // Here we would typically route to the dashboard
        window.location.href = "/product"; 
      }, 2000);
    }, 2000);
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl mx-auto p-12 text-center"
      >
        <div className="size-24 mx-auto rounded-full bg-gradient-to-br from-[#a855f7] to-[#22d3ee] flex items-center justify-center shadow-2xl mb-8">
          <Bot className="size-12 text-white" />
        </div>
        <h2 className="text-4xl font-bold text-white mb-4">Your AI Employee is Ready</h2>
        <p className="text-lg text-muted-foreground mb-8">
          Apex HRMS has been successfully configured. Redirecting you to your intelligent workspace...
        </p>
        <Loader2 className="size-8 text-[#22d3ee] animate-spin mx-auto" />
      </motion.div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Progress Indicator */}
      <div className="mb-12">
        <div className="flex justify-between relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 rounded-full" />
          <motion.div 
            className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-[#a855f7] to-[#22d3ee] -translate-y-1/2 rounded-full" 
            initial={{ width: 0 }}
            animate={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
          
          {steps.map((s, i) => {
            const isActive = s.id === step;
            const isCompleted = s.id < step;
            return (
              <div key={i} className="relative z-10 flex flex-col items-center gap-3">
                <div className={`size-10 rounded-full flex items-center justify-center transition-colors duration-500 border-2 ${
                  isActive ? "bg-[#0a0a0f] border-[#22d3ee] text-[#22d3ee]" : 
                  isCompleted ? "bg-[#22d3ee] border-[#22d3ee] text-black" : 
                  "bg-[#0a0a0f] border-white/20 text-white/40"
                }`}>
                  {isCompleted ? <Check className="size-5" /> : <s.icon className="size-5" />}
                </div>
                <div className={`text-xs font-semibold ${isActive || isCompleted ? "text-white" : "text-white/40"}`}>
                  {s.title}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white/5 border border-white/10 rounded-[2rem] backdrop-blur-xl p-8 md:p-12 min-h-[400px] relative overflow-hidden flex flex-col">
        {/* Decorative Background */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#a855f7]/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="flex-1 relative">
          <AnimatePresence mode="wait">
            {/* Step 1: Company Details */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <h3 className="text-2xl font-bold text-white mb-2">Configure Company Details</h3>
                <p className="text-muted-foreground mb-8">Let&apos;s set up the core identity of your workspace.</p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">Workspace URL</label>
                    <div className="flex">
                      <div className="px-4 py-3 rounded-l-xl bg-white/5 border border-white/10 border-r-0 text-white/40 text-sm flex items-center">
                        apex.com/
                      </div>
                      <input type="text" placeholder="your-company" className="w-full px-4 py-3 rounded-r-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#a855f7]/50 transition-colors" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">Industry</label>
                    <select className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#a855f7]/50 appearance-none">
                      <option className="bg-[#0a0a0f]">Technology / Software</option>
                      <option className="bg-[#0a0a0f]">Healthcare</option>
                      <option className="bg-[#0a0a0f]">Finance</option>
                      <option className="bg-[#0a0a0f]">Retail</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: Team Setup */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <h3 className="text-2xl font-bold text-white mb-2">Create Departments</h3>
                <p className="text-muted-foreground mb-8">Define the structure of your organization.</p>
                
                <div className="flex flex-wrap gap-3">
                  {["Engineering", "Sales", "Marketing", "Human Resources", "Operations", "Finance", "Customer Support"].map((dept, i) => (
                    <div key={i} className="px-4 py-2 rounded-full border border-white/20 bg-white/5 text-white/80 text-sm hover:bg-white/10 cursor-pointer hover:border-white/40 transition-all">
                      + {dept}
                    </div>
                  ))}
                </div>
                <div className="pt-4">
                  <input type="text" placeholder="Add custom department..." className="w-full md:w-1/2 px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#a855f7]/50" />
                </div>
              </motion.div>
            )}

            {/* Step 3: Invite */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <h3 className="text-2xl font-bold text-white mb-2">Invite Your Team</h3>
                <p className="text-muted-foreground mb-8">Add your first employees or administrators.</p>
                
                <div className="space-y-4">
                  {[1, 2, 3].map((num) => (
                    <div key={num} className="flex gap-4">
                      <input type="email" placeholder={`Employee ${num} Email`} className="flex-1 px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#a855f7]/50" />
                      <select className="w-48 px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#a855f7]/50 appearance-none">
                        <option className="bg-[#0a0a0f]">Employee</option>
                        <option className="bg-[#0a0a0f]">Manager</option>
                        <option className="bg-[#0a0a0f]">Admin</option>
                      </select>
                    </div>
                  ))}
                </div>
                <button className="text-[#22d3ee] text-sm font-medium hover:underline">+ Add more rows</button>
              </motion.div>
            )}

            {/* Step 4: Activate AI */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 text-center pt-8"
              >
                <div className="size-20 mx-auto rounded-2xl bg-gradient-to-br from-[#a855f7] to-[#22d3ee] p-0.5 animate-pulse">
                  <div className="size-full bg-black rounded-2xl flex items-center justify-center">
                    <BrainCircuit className="size-10 text-white" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-white">Initialize AI Employee</h3>
                <p className="text-muted-foreground max-w-lg mx-auto">
                  Clicking below will activate your AI. It will immediately begin indexing your company structure and preparing the recruitment and payroll engines.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Controls */}
        <div className="pt-8 mt-8 border-t border-white/10 flex items-center justify-between">
          <button 
            onClick={() => setStep(Math.max(1, step - 1))}
            className={`px-6 py-3 rounded-full font-medium transition-colors ${step === 1 ? "opacity-0 pointer-events-none" : "text-white/60 hover:text-white hover:bg-white/5"}`}
          >
            Back
          </button>
          
          <button 
            onClick={handleNext}
            disabled={status !== "idle"}
            className="px-8 py-3 rounded-full bg-gradient-to-r from-[#a855f7] to-[#22d3ee] text-white font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50 shadow-lg shadow-[#a855f7]/20"
          >
            {status === "idle" ? (
              <>
                {step === 4 ? "Activate Platform" : "Continue"}
                {step === 4 ? <Play className="size-4" fill="currentColor" /> : <ArrowRight className="size-4" />}
              </>
            ) : (
              <><Loader2 className="size-5 animate-spin" /> Processing...</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
