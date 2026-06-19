"use client";

import { motion } from "motion/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function ProductFaq() {
  const faqs = [
    { question: "How does AI Interview work?", answer: "Our AI interviewer conducts preliminary interviews using voice, video, or text. It asks role-specific technical and behavioral questions, evaluates the candidate's answers in real-time, and generates a comprehensive scorecard for your hiring team." },
    { question: "How does AI ATS work?", answer: "The AI ATS completely automates resume screening. When candidates apply, the AI parses their resumes, matches their skills against the job description, ranks them, and instantly flags the top matches." },
    { question: "Can AI screen resumes?", answer: "Yes. Apex HRMS can parse and evaluate thousands of resumes in seconds, scoring each candidate on experience, skill relevance, and job fit without manual intervention." },
    { question: "Can AI answer employee questions?", answer: "Absolutely. The integrated HR Assistant acts like a ChatGPT for your workforce. Employees can ask about their leave balance, company policies, or payslips, and the AI will respond instantly using their specific secure data." },
    { question: "How does AI Payroll work?", answer: "AI Payroll handles salary processing automatically. It pulls attendance data, calculates overtime, deducts taxes, and applies compliance checks. Before processing, the AI audits the data for anomalies to ensure zero errors." },
    { question: "Is employee data secure?", answer: "Security is our top priority. We utilize AES-256 encryption, granular role-based access control, comprehensive audit logs, and secure cloud infrastructure to ensure full data privacy." },
    { question: "Can Apex HRMS replace manual HR work?", answer: "Yes. By automating payroll, attendance tracking, initial interview screening, and employee queries, Apex HRMS eliminates up to 80% of repetitive administrative HR tasks." }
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
            Product FAQ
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
