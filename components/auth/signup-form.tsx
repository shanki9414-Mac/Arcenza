"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Eye, EyeOff, Loader2, ShieldCheck, Lock, Server } from "lucide-react";
import { useRouter } from "next/navigation";

export function SignupForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    
    // Simulate auth & routing to onboarding
    setTimeout(() => {
      setStatus("success");
      setTimeout(() => {
        router.push("/onboarding");
      }, 1500);
    }, 2000);
  };

  return (
    <div className="w-full max-w-xl mx-auto pb-12">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center text-center py-20"
          >
            <div className="size-20 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6">
              <ShieldCheck className="size-10" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">Welcome to Apex HRMS</h2>
            <p className="text-muted-foreground">Preparing your AI workspace...</p>
          </motion.div>
        ) : (
          <motion.div 
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-8">
              <h1 className="text-3xl font-semibold text-white mb-2">Create Your AI HR Workspace</h1>
              <p className="text-muted-foreground">Get started with Apex HRMS in minutes.</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <button className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-white text-sm font-medium">
                <svg className="size-4" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
                Google
              </button>
              <button className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-white text-sm font-medium">
                <svg className="size-4" viewBox="0 0 21 21"><path fill="#f25022" d="M0 0h10v10H0z"/><path fill="#7fba00" d="M11 0h10v10H11z"/><path fill="#00a4ef" d="M0 11h10v10H0z"/><path fill="#ffb900" d="M11 11h10v10H11z"/></svg>
                Microsoft
              </button>
            </div>

            <div className="relative mb-8 text-center">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
              <span className="relative px-4 bg-[#0a0a0f] text-sm text-white/40">Or sign up with email</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Full Name</label>
                  <input required type="text" placeholder="John Doe" className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-[#a855f7]/50 focus:bg-black/60 transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Company Name</label>
                  <input required type="text" placeholder="Acme Corp" className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-[#a855f7]/50 focus:bg-black/60 transition-colors" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Work Email</label>
                  <input required type="email" placeholder="john@acme.com" className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-[#a855f7]/50 focus:bg-black/60 transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Phone Number</label>
                  <input required type="tel" placeholder="+1 (555) 000-0000" className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-[#a855f7]/50 focus:bg-black/60 transition-colors" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Company Size</label>
                <select required className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-[#a855f7]/50 focus:bg-black/60 transition-colors appearance-none">
                  <option value="" disabled selected className="text-white/20">Select company size</option>
                  <option value="1-50" className="bg-[#0a0a0f]">1-50 Employees</option>
                  <option value="51-200" className="bg-[#0a0a0f]">51-200 Employees</option>
                  <option value="201-500" className="bg-[#0a0a0f]">201-500 Employees</option>
                  <option value="500+" className="bg-[#0a0a0f]">500+ Employees</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div className="space-y-2 relative">
                  <label className="text-sm font-medium text-white/80">Password</label>
                  <div className="relative">
                    <input required type={showPassword ? "text" : "password"} placeholder="••••••••" className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-[#a855f7]/50 focus:bg-black/60 transition-colors" />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/80 transition-colors">
                      {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </div>
                <div className="space-y-2 relative">
                  <label className="text-sm font-medium text-white/80">Confirm Password</label>
                  <input required type={showPassword ? "text" : "password"} placeholder="••••••••" className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-[#a855f7]/50 focus:bg-black/60 transition-colors" />
                </div>
              </div>

              <div className="flex items-start gap-3 mt-6">
                <input required type="checkbox" id="terms" className="mt-1 rounded border-white/10 bg-black/40 text-[#a855f7] focus:ring-[#a855f7]/50" />
                <label htmlFor="terms" className="text-sm text-white/60">
                  I agree to the <a href="#" className="text-[#a855f7] hover:underline">Terms of Service</a> and <a href="#" className="text-[#a855f7] hover:underline">Privacy Policy</a>
                </label>
              </div>

              <button 
                type="submit" 
                disabled={status !== "idle"}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#a855f7] to-[#22d3ee] text-white font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50 mt-6 shadow-lg shadow-[#a855f7]/20"
              >
                {status === "idle" && "Create Account"}
                {status === "loading" && <><Loader2 className="size-5 animate-spin" /> Authenticating...</>}
              </button>
            </form>

            <p className="text-center text-sm text-white/50 mt-8 mb-12">
              Already have an account? <a href="/login" className="text-white font-medium hover:text-[#22d3ee] transition-colors">Sign In</a>
            </p>

            {/* Trust Section */}
            <div className="pt-8 border-t border-white/10">
              <div className="flex flex-wrap justify-center gap-6">
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <ShieldCheck className="size-4 text-emerald-500/70" /> Enterprise Security
                </div>
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <Lock className="size-4 text-emerald-500/70" /> Encrypted Data
                </div>
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <Server className="size-4 text-emerald-500/70" /> GDPR Ready
                </div>
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
