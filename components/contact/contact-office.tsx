"use client";

import { motion } from "motion/react";
import { Building2, MapPin, Clock, HeadphonesIcon } from "lucide-react";

export function ContactOffice() {
  return (
    <section className="relative py-24 overflow-hidden bg-[#0a0a0f]">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-6"
          >
            Our Office
          </motion.h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-[2.5rem] bg-white/5 border border-white/10 p-1 overflow-hidden"
        >
          {/* Abstract background visual inside the card */}
          <div className="absolute inset-0 z-0 opacity-20">
            <div className="absolute top-1/2 left-0 w-64 h-64 bg-emerald-500/50 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500/50 rounded-full blur-[80px]" />
          </div>

          <div className="relative z-10 bg-black/40 backdrop-blur-md rounded-[2.25rem] p-8 md:p-12 border border-white/5 flex flex-col md:flex-row items-center gap-12">
            
            <div className="flex-1 space-y-8">
              <div>
                <div className="flex items-center gap-3 text-white mb-2">
                  <Building2 className="size-6 text-emerald-400" />
                  <h3 className="text-2xl font-semibold">Macenza Technologies Pvt Ltd</h3>
                </div>
                <div className="flex items-start gap-3 text-muted-foreground mt-4">
                  <MapPin className="size-5 shrink-0 mt-0.5 text-white/40" />
                  <p>Global Headquarters<br />Technology Park, Innovation Sector<br />Tech City, 100001</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6 pt-6 border-t border-white/10">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-white/80 font-medium">
                    <Clock className="size-4 text-blue-400" />
                    Business Hours
                  </div>
                  <p className="text-sm text-muted-foreground pl-6">Monday - Friday<br />9:00 AM - 6:00 PM (EST)</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-white/80 font-medium">
                    <HeadphonesIcon className="size-4 text-purple-400" />
                    Support Hours
                  </div>
                  <p className="text-sm text-muted-foreground pl-6">24/7 Online Support<br />AI Assistant Always Active</p>
                </div>
              </div>
            </div>

            {/* Visual animated globe/map placeholder */}
            <div className="w-full md:w-1/3 aspect-square relative flex items-center justify-center">
              <div className="absolute inset-0 bg-white/5 rounded-full border border-white/10 flex items-center justify-center">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute rounded-full border border-emerald-500/30"
                    initial={{ width: "20%", height: "20%", opacity: 1 }}
                    animate={{ width: "100%", height: "100%", opacity: 0 }}
                    transition={{ duration: 4, repeat: Infinity, delay: i * 1.3 }}
                  />
                ))}
                <MapPin className="size-8 text-emerald-400 relative z-10" />
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
