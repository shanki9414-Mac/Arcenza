"use client";

import { motion } from "motion/react";
import { ArrowDown, DollarSign, Building, Users } from "lucide-react";

export function WhiteLabelSetPricing() {
  const plans = [
    { name: "Starter Plan", price: "$49", color: "from-blue-500/20 to-cyan-500/20", border: "border-cyan-500/30" },
    { name: "Professional Plan", price: "$99", color: "from-emerald-500/20 to-teal-500/20", border: "border-emerald-500/30" },
    { name: "Business Plan", price: "$199", color: "from-purple-500/20 to-pink-500/20", border: "border-purple-500/30" },
    { name: "Enterprise Plan", price: "Custom", color: "from-amber-500/20 to-orange-500/20", border: "border-orange-500/30" }
  ];

  const flowSteps = [
    { title: "Apex White Label Platform", icon: Building },
    { title: "Your Brand", icon: Building },
    { title: "Your Pricing", icon: DollarSign },
    { title: "Your Customers", icon: Users },
    { title: "Your Profit", icon: DollarSign }
  ];

  return (
    <section className="relative py-32 overflow-hidden bg-[#0a0a0f]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            You Control The Pricing. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">You Keep The Profit.</span>
          </motion.h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Unlike franchise models, you decide how much to charge your customers. There are no restrictions on your pricing strategy.
          </p>
          <p className="text-lg text-white/70 mt-4">
            Charge what your market is willing to pay and build recurring monthly revenue under your own brand.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Animated Flow */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            {flowSteps.map((step, i) => (
              <div key={i} className="flex flex-col items-center">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center gap-3 w-72 justify-center shadow-lg hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-colors"
                >
                  <step.icon className="size-5 text-emerald-400" />
                  <span className="font-bold text-white tracking-wide">{step.title}</span>
                </motion.div>
                
                {i < flowSteps.length - 1 && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    whileInView={{ opacity: 1, height: "auto" }}
                    viewport={{ once: true }}
                    transition={{ delay: (i * 0.15) + 0.1 }}
                    className="py-3"
                  >
                    <ArrowDown className="size-6 text-emerald-400 animate-bounce" />
                  </motion.div>
                )}
              </div>
            ))}
          </motion.div>

          {/* Pricing Examples */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">Sell Under Your Own Brand. Set Your Own Prices.</h3>
              <p className="text-muted-foreground text-lg mb-8">
                You are free to create your own plans, packages, and pricing structure. You decide everything.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {plans.map((plan, i) => (
                <div key={i} className={`p-6 rounded-2xl bg-gradient-to-br ${plan.color} border ${plan.border} backdrop-blur-sm`}>
                  <div className="text-sm font-bold text-white/60 uppercase tracking-wider mb-2">Example</div>
                  <div className="text-xl font-bold text-white mb-1">{plan.name}</div>
                  <div className="text-3xl font-black text-white flex items-end gap-1">
                    {plan.price}
                    {plan.price !== "Custom" && <span className="text-base text-white/50 font-medium mb-1">/month</span>}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
