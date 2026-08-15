"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function ProcessSection() {
  return (
    <section className="w-full bg-[#050505] text-white py-32 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        
        {/* Left: Text Content */}
        <motion.div 
          className="flex-1 space-y-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h3 className="text-emerald-400 font-mono tracking-widest text-sm uppercase">The Art of the Blend</h3>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white/90 leading-tight">
            A collision of two <br/> ancient traditions.
          </h2>
          <p className="text-xl text-white/60 font-medium max-w-xl leading-relaxed">
            We source the finest ceremonial grade Uji matcha and pair it with a deep, dark-roast espresso. 
            The result is a zero-gravity experience that defies physics and elevates your morning ritual.
          </p>
        </motion.div>

        {/* Right: Abstract Visual / Feature Card */}
        <motion.div 
          className="flex-1 w-full"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <div className="relative w-full rounded-2xl overflow-hidden shadow-[0_0_100px_rgba(16,185,129,0.1)] border border-emerald-900/30">
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{
                duration: 4,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "loop"
              }}
              className="relative w-full flex items-center justify-center z-10"
              style={{ mixBlendMode: "screen" }}
            >
              <img 
                src="/matcha.gif" 
                alt="Matcha Explosion Animation"
                className="w-full h-auto object-contain"
              />
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
