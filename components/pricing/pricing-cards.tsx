"use client";

import { motion } from "motion/react";
import { Check, X, Sparkles } from "lucide-react";

interface PricingCardsProps {
  isYearly: boolean;
}

export function PricingCards({ isYearly }: PricingCardsProps) {
  const getPrice = (base: number) => {
    return isYearly ? Math.floor(base * 0.8) : base;
  };

  const plans = [
    {
      name: "Basic HRMS",
      price: getPrice(499),
      bestFor: "Small Businesses",
      description: "Essential HR tools to manage your growing team.",
      features: [
        "Employee Management",
        "Attendance Tracking",
        "Leave Management",
        "Holiday Calendar",
        "Employee Directory",
        "Basic Reports",
        "Mobile Access",
        "Email Notifications",
        "50 Employees Included",
        "Basic Support",
      ],
      missingFeatures: [
        "AI Interview",
        "AI Resume Screening",
        "AI HR Assistant",
        "AI Analytics",
      ],
      aiCredits: "0 Credits",
      buttonText: "Get Started",
      isPopular: false,
    },
    {
      name: "AI Starter",
      price: getPrice(1999),
      bestFor: "Growing Companies",
      description: "Everything in Basic Plus AI-powered automation.",
      features: [
        "AI ATS Resume Screening",
        "AI Candidate Ranking",
        "AI Recruitment Assistant",
        "AI HR Chat Assistant",
        "Smart Reports",
        "Workforce Insights",
        "Payroll Automation",
        "Shift Management",
        "Department Analytics",
        "Advanced Reports",
        "Up To 250 Employees",
      ],
      missingFeatures: [],
      aiCredits: "500 AI Credits Monthly",
      creditUses: [
        "AI Interviews",
        "Resume Analysis",
        "Candidate Scoring",
        "AI Chat Queries",
      ],
      buttonText: "Start AI Plan",
      isPopular: true,
    },
    {
      name: "AI Enterprise",
      price: getPrice(2499),
      bestFor: "Companies Wanting Full AI Automation",
      description: "Everything in AI Starter Plus advanced enterprise capabilities.",
      features: [
        "AI Interview Agent",
        "Automated Candidate Evaluation",
        "AI Hiring Recommendations",
        "AI Workforce Analytics",
        "AI Attendance Intelligence",
        "AI Payroll Automation",
        "AI Attrition Prediction",
        "AI Performance Insights",
        "Executive Dashboards",
        "Unlimited Reports",
        "API Access",
        "Priority Support",
        "Unlimited Employees",
      ],
      missingFeatures: [],
      aiCredits: "2000 AI Credits Monthly",
      creditUses: [
        "AI Interviews",
        "Video Interviews",
        "Resume Screening",
        "Candidate Analysis",
        "AI Assistant Queries",
        "AI Analytics",
      ],
      buttonText: "Contact Sales",
      isPopular: false,
    },
  ];

  return (
    <section className="relative py-12">
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className={`relative p-8 rounded-[2.5rem] backdrop-blur-xl border flex flex-col ${
                plan.isPopular 
                  ? "bg-[#0a0a0f] border-[#a855f7]/50 shadow-[0_0_50px_rgba(168,85,247,0.15)] lg:-mt-8" 
                  : "bg-white/5 border-white/10"
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#22d3ee] to-[#a855f7] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="size-3" />
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-medium text-white mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-6 h-10">{plan.bestFor}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">₹{plan.price}</span>
                  <span className="text-muted-foreground">/ Month</span>
                </div>
                {isYearly && (
                  <p className="text-xs text-emerald-400 mt-2">Billed annually at ₹{plan.price * 12}</p>
                )}
              </div>

              <button className={`w-full py-3 rounded-full font-medium transition-colors mb-8 ${
                plan.isPopular
                  ? "bg-white text-black hover:bg-white/90"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}>
                {plan.buttonText}
              </button>

              <div className="space-y-6 flex-1">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">Features</h4>
                  <ul className="space-y-3">
                    {plan.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm text-white/80">
                        <Check className="size-4 text-[#22d3ee] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                    {plan.missingFeatures.map((feature, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm text-white/30">
                        <X className="size-4 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">AI Credits</h4>
                  <div className="p-3 rounded-xl bg-[#a855f7]/10 border border-[#a855f7]/20 text-[#a855f7] font-medium text-sm mb-4">
                    {plan.aiCredits}
                  </div>
                  {plan.creditUses && (
                    <ul className="space-y-2">
                      {plan.creditUses.map((use, j) => (
                        <li key={j} className="flex items-center gap-2 text-xs text-white/60">
                          <div className="size-1 bg-white/20 rounded-full" />
                          {use}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
