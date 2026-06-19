"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";

export function ProductFeatureGrid() {
  const categories = [
    {
      title: "Core HR",
      items: ["Employee Database", "Document Management", "Org Charts", "Asset Management", "Announcements"]
    },
    {
      title: "Recruitment",
      items: ["Job Posting", "Career Pages", "Offer Letters", "Background Checks", "Referral Management"]
    },
    {
      title: "AI ATS",
      items: ["Resume Parsing", "Candidate Ranking", "Smart Filtering", "Pipeline Management", "Email Templates"]
    },
    {
      title: "AI Interview",
      items: ["Voice Interviews", "Video Analysis", "Text Chatbots", "Skill Evaluation", "Scorecards"]
    },
    {
      title: "Payroll",
      items: ["Salary Processing", "Tax Compliance", "Deductions", "Payslips", "Direct Deposit"]
    },
    {
      title: "Attendance",
      items: ["Biometric Sync", "Shift Rostering", "Leave Tracking", "Timesheets", "Geofencing"]
    },
    {
      title: "Performance",
      items: ["360 Reviews", "OKRs", "1-on-1 Meetings", "Skill Matrices", "Feedback Forms"]
    },
    {
      title: "Analytics",
      items: ["Custom Reports", "Predictive Attrition", "Diversity Metrics", "Cost Analysis", "Data Export"]
    },
    {
      title: "Automation",
      items: ["Approval Workflows", "Scheduled Reports", "Email Triggers", "Task Assignment", "Onboarding Steps"]
    },
    {
      title: "Employee Portal",
      items: ["Mobile App", "Self-Service Profile", "Helpdesk Tickets", "Company Directory", "Peer Recognition"]
    },
    {
      title: "Security",
      items: ["SSO / SAML", "2FA", "Audit Logs", "Role Permissions", "GDPR Compliance"]
    },
    {
      title: "Integrations",
      items: ["Slack/Teams", "Google Workspace", "Accounting APIs", "Job Boards", "Zapier"]
    }
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#0a0a0f]">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            Complete Feature Showcase
          </motion.h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to run a world-class HR department, natively integrated into a single AI platform.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="p-6 rounded-[2rem] bg-white/5 border border-white/5"
            >
              <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">{category.title}</h3>
              <ul className="space-y-4">
                {category.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 text-white/70">
                    <Check className="size-4 text-[#22d3ee] shrink-0 mt-0.5" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
