"use client";

import { motion } from "motion/react";
import { Smartphone, Download, CalendarCheck, User, Bell, FileText } from "lucide-react";

export function ProductSelfService() {
  const tools = [
    { icon: CalendarCheck, title: "Apply Leave" },
    { icon: Clock, title: "Attendance View", originalIcon: true },
    { icon: Download, title: "Payslip Download" },
    { icon: User, title: "Profile Management" },
    { icon: Bell, title: "Company Announcements" },
    { icon: FileText, title: "Documents Access" }
  ];

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6">
                Empower <span className="text-blue-400">Employees</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Give your workforce full control over their HR needs. From downloading payslips to checking leave balances, the Employee Self Service portal is available 24/7 on any device.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {tools.map((tool, i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                    {/* @ts-expect-error icon type mismatch */}
                    {tool.originalIcon ? <Clock className="size-4" /> : <tool.icon className="size-4" />}
                  </div>
                  <span className="text-sm font-medium text-white/90">{tool.title}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
            {/* Mobile App Mockup */}
            <div className="w-[300px] h-[600px] rounded-[3rem] bg-black border-[8px] border-zinc-800 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 inset-x-0 h-6 bg-zinc-800 rounded-b-3xl mx-auto w-1/2 z-20" /> {/* Notch */}
              
              <div className="absolute inset-0 bg-[#050508] p-6 pt-12 flex flex-col gap-6">
                <div className="flex items-center justify-between text-white">
                  <div>
                    <div className="text-xs text-muted-foreground">Good Morning,</div>
                    <div className="font-semibold">Sarah Jenkins</div>
                  </div>
                  <div className="size-10 rounded-full bg-blue-500 flex items-center justify-center font-bold">SJ</div>
                </div>

                <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
                  <div className="text-sm opacity-90 mb-1">Leave Balance</div>
                  <div className="text-3xl font-bold">14 Days</div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center gap-2 text-center cursor-pointer">
                    <CalendarCheck className="size-6 text-emerald-400" />
                    <span className="text-xs text-white">Apply Leave</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center justify-center gap-2 text-center cursor-pointer">
                    <Download className="size-6 text-purple-400" />
                    <span className="text-xs text-white">Payslip</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="absolute bottom-10 -right-10 p-4 rounded-2xl bg-[#0a0a0f]/90 border border-white/10 backdrop-blur-xl flex items-center gap-4 shadow-xl">
              <Smartphone className="size-8 text-blue-400" />
              <div>
                <div className="text-white font-semibold">Mobile Access</div>
                <div className="text-xs text-muted-foreground">iOS & Android</div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

// Added missing import manually for the hacky true above
import { Clock } from "lucide-react";
