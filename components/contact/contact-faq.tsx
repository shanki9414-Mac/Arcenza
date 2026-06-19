"use client";

import { motion } from "motion/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function ContactFaq() {
  const faqs = [
    { question: "How quickly can I get a demo?", answer: "Once you submit the demo request form, our system will automatically allow you to pick an available time slot. Demos are typically scheduled within 24-48 hours." },
    { question: "Do you provide onboarding support?", answer: "Yes, our AI Enterprise and Starter plans include dedicated onboarding specialists to help migrate your existing employee data and configure your AI agents." },
    { question: "Can Apex HRMS be customized?", answer: "Absolutely. The platform features modular architecture, allowing you to enable or disable specific features (like AI ATS or Payroll) based on your company's unique needs." },
    { question: "How does AI Interview work?", answer: "The AI Interview agent conducts preliminary video or text-based interviews, analyzing candidate responses for technical accuracy and soft skills, providing recruiters with an actionable scorecard." },
    { question: "How does AI ATS work?", answer: "Our Applicant Tracking System uses machine learning to automatically parse, rank, and match resumes against your job descriptions, highlighting the best candidates instantly." },
    { question: "Do you offer enterprise plans?", answer: "Yes, we offer custom Enterprise plans with unlimited AI credits, dedicated account managers, and custom API integrations. Talk to sales for a quote." },
    { question: "Can I migrate from another HRMS?", answer: "Yes, we support automated one-click migrations from popular HR platforms like Workday, BambooHR, and Rippling." },
    { question: "How secure is employee data?", answer: "We use AES-256 encryption, role-based access control, and comply strictly with global data protection regulations to ensure your workforce data remains entirely secure." }
  ];

  return (
    <section className="relative py-24 overflow-hidden bg-[#0a0a0f]">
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
                <AccordionTrigger className="text-left text-white font-medium hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
