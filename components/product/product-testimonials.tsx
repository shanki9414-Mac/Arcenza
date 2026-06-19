"use client";

import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

export function ProductTestimonials() {
  const testimonials = [
    {
      quote: "The AI ATS reduced our time-to-hire by almost 3 weeks. It parses hundreds of resumes instantly and surfaces the exact candidates we need. It's like having 5 extra recruiters.",
      author: "Jessica T.",
      role: "VP of HR, TechCorp",
      highlight: "Hiring Speed"
    },
    {
      quote: "Zero-touch payroll is not a buzzword here. Apex automatically calculates overtime, deducts taxes, and flags anomalies before processing. We save days of manual work every month.",
      author: "Michael R.",
      role: "Finance Director, BuildCo",
      highlight: "Payroll Automation"
    },
    {
      quote: "The AI Interviewer conducts preliminary technical rounds for our engineering team. The scorecards are incredibly accurate, saving our seniors countless hours of interviewing.",
      author: "Sarah L.",
      role: "CTO, Innovate AI",
      highlight: "AI Interview Success"
    }
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#0a0a0f]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            Loved By HR Teams
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 relative"
            >
              <Quote className="absolute top-8 right-8 size-12 text-white/5" />
              
              <div className="inline-block px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-wider mb-8">
                {t.highlight}
              </div>

              <div className="flex items-center gap-1 mb-6 text-yellow-400">
                {[...Array(5)].map((_, j) => <Star key={j} className="size-4 fill-current" />)}
              </div>

              <p className="text-lg text-white/90 mb-8 leading-relaxed">
                &quot;{t.quote}&quot;
              </p>

              <div className="flex items-center gap-4">
                <div className="size-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-white">{t.author}</div>
                  <div className="text-sm text-white/50">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
