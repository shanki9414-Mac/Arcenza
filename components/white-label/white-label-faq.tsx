"use client";

import { motion } from "motion/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function WhiteLabelFaq() {
  const faqs = [
    { q: "Can I use my own brand name?", a: "Yes, the platform is 100% white-labeled. Your clients will only see your brand name, never Apex HRMS." },
    { q: "Can I use my own domain?", a: "Yes, we configure the platform to run entirely on your custom domain (e.g., app.yourcompany.com)." },
    { q: "Can I change colors and logo?", a: "Absolutely. We customize the platform interface to match your exact brand colors and upload your custom logos." },
    { q: "Do I own my clients?", a: "Yes. You have full ownership of your clients, their data, and your pricing relationship with them." },
    { q: "How do AI credits work?", a: "Your monthly platform fee includes a generous allocation of AI credits that cover resume parsing, AI interviews, and chat queries for your clients." },
    { q: "Can I charge my own pricing?", a: "Yes! You have complete control over how much you charge your clients. You keep 100% of your subscription revenue." },
    { q: "Do you provide technical support?", a: "Yes, we manage all technical infrastructure, bug fixes, and server maintenance, acting as your silent engineering team." },
    { q: "Can I resell globally?", a: "Yes, the platform is cloud-based and can be sold to clients anywhere in the world." },
    { q: "Can I create multiple plans?", a: "Yes, the Admin Control Panel allows you to create different subscription tiers and feature packages for your clients." }
  ];

  return (
    <section className="relative py-24 overflow-hidden bg-[#050508]">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            Frequently Asked Questions
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem 
                key={i} 
                value={`faq-${i}`}
                className="bg-white/5 border border-white/10 rounded-2xl px-6 data-[state=open]:bg-white/10 transition-colors"
              >
                <AccordionTrigger className="text-left text-white font-medium hover:no-underline py-6 text-lg">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
