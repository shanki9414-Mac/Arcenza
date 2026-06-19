"use client";

import { motion } from "motion/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function PricingFaq() {
  const faqs = [
    {
      question: "What are AI Credits?",
      answer: "AI Credits are the currency used to perform automated actions within Apex HRMS. Different actions consume different amounts of credits based on their computational complexity. For example, generating a smart report might cost 1 credit, while conducting a full AI video interview might cost 5 credits."
    },
    {
      question: "How does AI Interview work?",
      answer: "Our AI Interviewer can conduct fully autonomous preliminary interviews via voice or video. It asks role-specific questions, evaluates the candidate's technical and soft skills in real-time, and generates a comprehensive scorecard for your HR team to review."
    },
    {
      question: "Can I upgrade later?",
      answer: "Absolutely. You can upgrade from Basic HRMS to AI Starter or AI Enterprise at any time. Your subscription will be prorated automatically based on your billing cycle."
    },
    {
      question: "Can unused credits be carried forward?",
      answer: "Yes, on the AI Enterprise plan, up to 10% of your monthly unused credits roll over to the next month. On the AI Starter plan, credits reset at the beginning of each billing cycle."
    },
    {
      question: "Do you provide onboarding support?",
      answer: "Yes, all plans include self-serve onboarding resources. AI Starter includes a dedicated onboarding session, and AI Enterprise comes with a dedicated success manager to ensure your HR data is migrated flawlessly."
    },
    {
      question: "Is payroll included?",
      answer: "Payroll processing and zero-touch automation are included in both the AI Starter and AI Enterprise plans. The Basic plan allows for payroll data export but does not automate the calculation process."
    },
    {
      question: "Can I buy extra AI credits?",
      answer: "Yes, you can purchase add-on AI Credit packs at any time from your dashboard without having to upgrade your core plan."
    },
    {
      question: "How secure is Apex HRMS?",
      answer: "We use AES-256 bank-grade encryption for all data at rest and in transit. We are fully compliant with GDPR, SOC2 Type II, and ISO 27001 standards."
    }
  ];

  return (
    <section className="relative py-32 overflow-hidden">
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
                value={`item-${i}`}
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
