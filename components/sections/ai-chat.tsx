"use client";

import { motion } from "motion/react";
import { MessageSquare, Send, User, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

export function AiChat() {
  const conversationFlow = [
    { role: "user", text: "How many employees are present today?" },
    { role: "assistant", text: "Today, 142 employees are present out of 145. 3 are absent. The attendance rate is 97.9%." },
    { role: "user", text: "What is this month's payroll cost?" },
    { role: "assistant", text: "The estimated payroll cost for this month is $248,500, which is within the allocated budget." },
  ];

  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev < conversationFlow.length) {
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [conversationFlow.length]);

  const messages = [
    { role: "assistant", text: "Hello! I'm your AI HR Assistant. What would you like to know about your workforce?" },
    ...conversationFlow.slice(0, visibleCount)
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#050508]">
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-[#a855f7]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Chat Interface Mockup */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex-1 w-full max-w-md mx-auto relative"
          >
            <div className="relative rounded-3xl bg-[#0a0a0f] border border-white/10 shadow-2xl overflow-hidden flex flex-col h-[500px]">
              {/* Header */}
              <div className="p-4 border-b border-white/10 flex items-center gap-3 bg-white/[0.02]">
                <div className="relative size-10 rounded-full bg-gradient-to-tr from-[#a855f7] to-[#22d3ee] flex items-center justify-center p-[2px]">
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#a855f7] to-[#22d3ee] rounded-full animate-pulse blur-sm opacity-50" />
                  <div className="w-full h-full bg-[#050508] rounded-full flex items-center justify-center relative z-10">
                    <Sparkles className="size-4 text-[#22d3ee]" />
                  </div>
                </div>
                <div>
                  <h3 className="text-white font-medium text-sm">HR Intelligence</h3>
                  <p className="text-xs text-emerald-400 flex items-center gap-1">
                    <span className="size-1.5 rounded-full bg-emerald-400" /> Online
                  </p>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4 flex flex-col justify-end">
                {messages.map((msg, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className={`flex items-end gap-2 max-w-[85%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
                  >
                    <div className={`size-6 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === "user" ? "bg-white/10" : "bg-[#a855f7]/20 text-[#a855f7]"}`}>
                      {msg.role === "user" ? <User className="size-3 text-white/50" /> : <Sparkles className="size-3" />}
                    </div>
                    <div className={`p-3 rounded-2xl text-sm ${
                      msg.role === "user" 
                        ? "bg-white/10 text-white rounded-br-none" 
                        : "bg-gradient-to-br from-[#a855f7]/10 to-[#22d3ee]/10 text-white/90 border border-white/5 rounded-bl-none"
                    }`}>
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Input Area */}
              <div className="p-4 border-t border-white/10 bg-white/[0.02]">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Ask about attendance, payroll..." 
                    className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-4 pr-12 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#a855f7]/50 transition-colors"
                    disabled
                  />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#a855f7] text-white">
                    <Send className="size-3" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex-1 space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#a855f7]/10 border border-[#a855f7]/20 text-[#a855f7]">
              <MessageSquare className="size-4" />
              <span className="text-sm font-medium">Conversational HR</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white">
              Ask Your HR Data <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] to-[#6398f5]">Anything</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              A dedicated AI assistant understands your HR data and answers questions instantly. No more digging through reports or writing SQL queries.
            </p>

            <div className="space-y-3 pt-4">
              <p className="text-sm font-semibold text-white/80 mb-4">Try asking things like:</p>
              {[
                "Which department has the highest absenteeism?",
                "Show me pending leave requests for Engineering.",
                "What is our current attrition rate?",
                "Who has upcoming work anniversaries?"
              ].map((query, i) => (
                <div key={i} className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white/70 text-sm italic hover:bg-white/10 transition-colors cursor-default">
                  &quot;{query}&quot;
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
