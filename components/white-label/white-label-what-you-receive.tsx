"use client";

import { motion } from "motion/react";
import { Globe, Palette, Settings, LayoutDashboard, Mail, Smartphone, Brain, Briefcase, Video, Banknote, CalendarDays, Users, Megaphone, BarChart3, UsersRound, Shield } from "lucide-react";

export function WhiteLabelWhatYouReceive() {
  const items = [
    { title: "Your Own Brand Name", icon: Palette },
    { title: "Custom Logo", icon: Palette },
    { title: "Custom Domain", icon: Globe },
    { title: "White Label Dashboard", icon: LayoutDashboard },
    { title: "White Label Login Page", icon: Settings },
    { title: "White Label Emails", icon: Mail },
    { title: "White Label Mobile App", icon: Smartphone },
    { title: "AI HR Employee", icon: Brain },
    { title: "AI ATS", icon: Briefcase },
    { title: "AI Interview System", icon: Video },
    { title: "Payroll Automation", icon: Banknote },
    { title: "Attendance Management", icon: CalendarDays },
    { title: "Employee Management", icon: Users },
    { title: "Recruitment Management", icon: Megaphone },
    { title: "Analytics Dashboard", icon: BarChart3 },
    { title: "Client Management", icon: UsersRound },
    { title: "Admin Control Panel", icon: Shield }
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#050508]">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            Everything You Need To Launch
          </motion.h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            You receive a complete, enterprise-grade AI software platform, fully customized to match your branding.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 8) * 0.05 }}
              className="p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all group flex items-start gap-4"
            >
              <div className="p-2 rounded-lg bg-gradient-to-br from-[#a855f7]/20 to-[#22d3ee]/20 text-[#22d3ee] group-hover:text-white transition-colors">
                <item.icon className="size-5" />
              </div>
              <div className="font-medium text-white/90 text-sm leading-snug mt-1">
                {item.title}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
