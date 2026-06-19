"use client";

import { motion } from "motion/react";
import { Send, Sparkles, User, Brain } from "lucide-react";

export function ProductHrAssistant() {
  const chatMessages = [
    { type: "user", text: "How many employees are present today?" },
    { type: "ai", text: "Today, 142 out of 150 employees are present (94.6%). 3 are on approved leave, and 5 have not checked in." },
    { type: "user", text: "Which department has the highest turnover?" },
    { type: "ai", text: "The Sales department has the highest turnover at 12% annually, followed by Customer Support at 8%." }
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#0a0a0f]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-6"
          >
            <Brain className="size-4" />
            <span className="text-sm font-medium">Conversational AI</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            Your Personal HR <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Intelligence Assistant</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Talk to your HR data like ChatGPT. Get instant answers regarding payroll, attendance, leave balances, and predictive analytics simply by asking.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto rounded-[2rem] bg-[#050508] border border-white/10 shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="p-4 border-b border-white/10 bg-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <Sparkles className="size-5 text-black" />
              </div>
              <div>
                <div className="text-white font-medium">Apex HR Intelligence</div>
                <div className="text-xs text-emerald-400">Online</div>
              </div>
            </div>
          </div>

          {/* Chat Body */}
          <div className="p-6 space-y-6 bg-[url('/grid.svg')] bg-center bg-fixed">
            {chatMessages.map((msg, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: msg.type === "user" ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.3 }}
                className={`flex gap-4 ${msg.type === "user" ? "flex-row-reverse" : "flex-row"}`}
              >
                <div className={`size-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.type === "user" ? "bg-white/10" : "bg-gradient-to-br from-emerald-400 to-cyan-400"
                }`}>
                  {msg.type === "user" ? <User className="size-4 text-white" /> : <Sparkles className="size-4 text-black" />}
                </div>
                <div className={`p-4 rounded-2xl max-w-[80%] text-sm ${
                  msg.type === "user" 
                    ? "bg-white/10 text-white rounded-tr-none" 
                    : "bg-emerald-500/10 border border-emerald-500/20 text-white/90 rounded-tl-none"
                }`}>
                  {msg.text}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-white/10 bg-white/5">
            <div className="relative">
              <input 
                readOnly
                value="Show pending leave requests..."
                className="w-full pl-4 pr-12 py-3 rounded-xl bg-black/40 border border-white/10 text-white/50 focus:outline-none"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                <Send className="size-4" />
              </button>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
