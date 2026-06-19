"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";

export function WhiteLabelFeatures() {
  const features = [
    "Custom Logo",
    "Custom Domain",
    "Custom Colors",
    "Custom Email Templates",
    "Custom Branding",
    "Custom Client Portal",
    "Branded Reports",
    "Branded Notifications",
    "Branded Dashboard",
    "Branded Login Experience"
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#050508]">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            Completely Your Brand
          </motion.h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your visitors and clients will never know about Apex. They will feel like they are using YOUR proprietary software.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 md:p-12 rounded-[3rem] bg-white/5 border border-white/10"
        >
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="size-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                  <Check className="size-4" />
                </div>
                <span className="text-lg font-medium text-white/90">{feature}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
