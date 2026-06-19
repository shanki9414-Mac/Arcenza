"use client";

import { motion } from "motion/react";
import { ShieldCheck, Lock, Key, Server, Database, UserCheck } from "lucide-react";

export function ContactSecurity() {
  const cards = [
    { title: "Enterprise Security", icon: ShieldCheck, desc: "Bank-grade protection for your HR data" },
    { title: "Data Encryption", icon: Lock, desc: "AES-256 encryption at rest and in transit" },
    { title: "Role-Based Access", icon: Key, desc: "Granular permissions for complete control" },
    { title: "Cloud Infrastructure", icon: Server, desc: "ISO 27001 certified data centers" },
    { title: "Regular Backups", icon: Database, desc: "Automated hourly data snapshots" },
    { title: "Privacy First Design", icon: UserCheck, desc: "GDPR and CCPA compliant architecture" }
  ];

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-6"
          >
            <ShieldCheck className="size-4" />
            <span className="text-sm font-medium">Enterprise Grade</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            Trusted By Modern Businesses
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-[#0a0a0f] border border-white/5 hover:border-white/10 hover:bg-white/[0.02] transition-colors flex items-start gap-4 group"
            >
              <div className="p-3 rounded-xl bg-white/5 text-white/50 group-hover:text-white transition-colors">
                <card.icon className="size-6" />
              </div>
              <div>
                <h3 className="text-white font-medium mb-1">{card.title}</h3>
                <p className="text-sm text-muted-foreground">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
