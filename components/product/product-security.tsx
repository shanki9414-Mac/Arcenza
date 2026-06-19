"use client";

import { motion } from "motion/react";
import { ShieldCheck, Lock, Key, Server, Database, UserCheck } from "lucide-react";

export function ProductSecurity() {
  const securityFeatures = [
    { title: "Role Based Access", icon: Key },
    { title: "End-to-End Encryption", icon: Lock },
    { title: "Comprehensive Audit Logs", icon: ShieldCheck },
    { title: "Cloud Infrastructure", icon: Server },
    { title: "Automated Data Backups", icon: Database },
    { title: "Secure Authentication", icon: UserCheck }
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#050508]">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center size-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-8"
          >
            <ShieldCheck className="size-10" />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            Enterprise-Grade Security
          </motion.h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your workforce data is your most valuable asset. Apex HRMS protects it with military-grade encryption and strict compliance controls.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {securityFeatures.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-[2rem] bg-white/5 border border-white/5 hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-colors flex items-center gap-4"
            >
              <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
                <feature.icon className="size-6" />
              </div>
              <h3 className="font-semibold text-white/90">{feature.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
