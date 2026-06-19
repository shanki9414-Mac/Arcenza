"use client";

import { motion } from "motion/react";
import { Check, Minus, Infinity as InfinityIcon } from "lucide-react";

export function PricingComparison() {
  const categories = [
    {
      name: "Core HR",
      features: [
        { name: "Employee Management", basic: true, starter: true, enterprise: true },
        { name: "Attendance Management", basic: true, starter: true, enterprise: true },
        { name: "Leave Management", basic: true, starter: true, enterprise: true },
        { name: "Holiday Calendar", basic: true, starter: true, enterprise: true },
        { name: "Employee Self Service", basic: false, starter: true, enterprise: true },
        { name: "Employee Limit", basic: "50", starter: "250", enterprise: "Unlimited" },
      ]
    },
    {
      name: "Payroll & Operations",
      features: [
        { name: "Payroll Processing", basic: false, starter: true, enterprise: true },
        { name: "Payroll Automation", basic: false, starter: true, enterprise: true },
        { name: "Shift Management", basic: false, starter: true, enterprise: true },
      ]
    },
    {
      name: "Recruitment & ATS",
      features: [
        { name: "Recruitment Module", basic: false, starter: true, enterprise: true },
        { name: "ATS System", basic: false, starter: true, enterprise: true },
        { name: "Resume Screening", basic: false, starter: true, enterprise: true },
        { name: "AI Resume Ranking", basic: false, starter: true, enterprise: true },
        { name: "AI Candidate Matching", basic: false, starter: false, enterprise: true },
      ]
    },
    {
      name: "AI Agents & Interviews",
      features: [
        { name: "AI HR Chat Assistant", basic: false, starter: true, enterprise: true },
        { name: "AI Interview Agent", basic: false, starter: false, enterprise: true },
        { name: "Video Interviews", basic: false, starter: false, enterprise: true },
        { name: "AI Candidate Evaluation", basic: false, starter: false, enterprise: true },
        { name: "AI Hiring Recommendations", basic: false, starter: false, enterprise: true },
      ]
    },
    {
      name: "Analytics & Reporting",
      features: [
        { name: "Workforce Analytics", basic: false, starter: true, enterprise: true },
        { name: "Predictive Analytics", basic: false, starter: false, enterprise: true },
        { name: "Performance Insights", basic: false, starter: false, enterprise: true },
        { name: "Attrition Prediction", basic: false, starter: false, enterprise: true },
        { name: "Custom Reports", basic: false, starter: false, enterprise: true },
        { name: "Executive Dashboard", basic: false, starter: false, enterprise: true },
      ]
    },
    {
      name: "Platform",
      features: [
        { name: "Monthly AI Credits", basic: "0", starter: "500", enterprise: "2000" },
        { name: "API Access", basic: false, starter: false, enterprise: true },
        { name: "Priority Support", basic: false, starter: false, enterprise: true },
      ]
    }
  ];

  const renderValue = (val: boolean | string) => {
    if (typeof val === 'boolean') {
      return val 
        ? <Check className="size-5 text-emerald-400 mx-auto" /> 
        : <Minus className="size-5 text-white/20 mx-auto" />;
    }
    if (val === "Unlimited") {
      return <div className="flex items-center justify-center gap-1 text-[#22d3ee]"><InfinityIcon className="size-4" /></div>;
    }
    return <span className="text-white font-medium">{val}</span>;
  };

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            Compare Plans In Detail
          </motion.h2>
        </div>

        <div className="overflow-x-auto pb-8">
          <div className="min-w-[800px]">
            {/* Header */}
            <div className="grid grid-cols-4 gap-4 p-4 mb-4 border-b border-white/10 sticky top-0 bg-[#050508]/90 backdrop-blur-md z-10">
              <div className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Feature</div>
              <div className="text-center font-semibold text-white">Basic HRMS</div>
              <div className="text-center font-semibold text-[#a855f7]">AI Starter</div>
              <div className="text-center font-semibold text-[#22d3ee]">AI Enterprise</div>
            </div>

            {/* Categories */}
            <div className="space-y-12">
              {categories.map((category, i) => (
                <div key={i}>
                  <h3 className="text-lg font-medium text-white mb-4 bg-white/5 px-4 py-2 rounded-lg">{category.name}</h3>
                  <div className="space-y-2">
                    {category.features.map((feature, j) => (
                      <motion.div 
                        key={j}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="grid grid-cols-4 gap-4 p-4 rounded-xl hover:bg-white/[0.02] transition-colors border border-transparent hover:border-white/5"
                      >
                        <div className="text-sm text-white/80">{feature.name}</div>
                        <div className="text-center">{renderValue(feature.basic)}</div>
                        <div className="text-center">{renderValue(feature.starter)}</div>
                        <div className="text-center">{renderValue(feature.enterprise)}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
