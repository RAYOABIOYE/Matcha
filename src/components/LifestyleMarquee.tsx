"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

export default function LifestyleMarquee() {
  const marqueeVariants: Variants = {
    animate: {
      x: [0, -1036], // Approx width of one full segment to loop seamlessly
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 15,
          ease: "linear",
        },
      },
    },
  };

  return (
    <section className="w-full bg-emerald-900 py-12 overflow-hidden border-y border-emerald-500/30 flex items-center shadow-[0_0_100px_rgba(16,185,129,0.15)] relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-black/0 via-[#050505]/50 to-[#050505] pointer-events-none z-10" />
      
      <motion.div
        className="flex whitespace-nowrap"
        variants={marqueeVariants}
        animate="animate"
      >
        {/* We repeat the content multiple times to ensure seamless infinite scrolling */}
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center space-x-8 px-4">
            <span className="text-6xl md:text-8xl font-black tracking-tighter text-transparent w-max" style={{ WebkitTextStroke: "2px rgba(16, 185, 129, 0.5)" }}>
              ZERO GRAVITY MATCHA
            </span>
            <span className="text-emerald-400 text-4xl">◆</span>
            <span className="text-6xl md:text-8xl font-black tracking-tighter text-transparent w-max" style={{ WebkitTextStroke: "2px rgba(255, 255, 255, 0.2)" }}>
              EXPERIENCE THE VOID
            </span>
            <span className="text-emerald-400 text-4xl">◆</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
