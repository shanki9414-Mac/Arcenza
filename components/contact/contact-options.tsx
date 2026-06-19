"use client";

import { motion } from "motion/react";
import { Users, Calendar, HeadphonesIcon, Handshake, ArrowRight } from "lucide-react";

export function ContactOptions() {
  const options = [
    {
      title: "Sales Team",
      description: "Talk with our experts about pricing, features, and implementation.",
      icon: Users,
      buttonText: "Contact Sales",
      link: "#contact-sales",
      gradient: "from-[#22d3ee]/20 to-[#6398f5]/20",
      border: "hover:border-[#22d3ee]/50"
    },
    {
      title: "Book Product Demo",
      description: "See Apex HRMS in action with a live demonstration.",
      icon: Calendar,
      buttonText: "Schedule Demo",
      link: "#book-demo",
      gradient: "from-[#6398f5]/20 to-[#a855f7]/20",
      border: "hover:border-[#6398f5]/50"
    },
    {
      title: "Customer Support",
      description: "Need technical assistance? Our support team is ready to help.",
      icon: HeadphonesIcon,
      buttonText: "Get Support",
      link: "#support",
      gradient: "from-emerald-400/20 to-teal-500/20",
      border: "hover:border-emerald-500/50"
    },
    {
      title: "Partnership Opportunities",
      description: "Explore partnership and reseller opportunities with Apex.",
      icon: Handshake,
      buttonText: "Become Partner",
      link: "#partner",
      gradient: "from-orange-400/20 to-rose-400/20",
      border: "hover:border-orange-500/50"
    }
  ];

  return (
    <section className="relative py-20 overflow-hidden z-10">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-semibold tracking-tight text-white mb-4"
          >
            Choose How You Want To Connect
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {options.map((option, i) => (
            <motion.a
              href={option.link}
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group relative p-6 rounded-3xl bg-[#0a0a0f]/80 backdrop-blur-xl border border-white/10 ${option.border} transition-all duration-500 flex flex-col h-full`}
            >
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${option.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
              
              <div className="size-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <option.icon className="size-6 text-white/70 group-hover:text-white transition-colors" />
              </div>
              
              <h3 className="text-lg font-semibold text-white mb-2">{option.title}</h3>
              <p className="text-sm text-muted-foreground mb-8 flex-1">{option.description}</p>
              
              <div className="flex items-center gap-2 text-sm font-medium text-white/70 group-hover:text-white transition-colors mt-auto">
                {option.buttonText}
                <ArrowRight className="size-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
