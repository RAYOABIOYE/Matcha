"use client";

import React from "react";
import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "The Whisk",
    desc: "Ceremonial matcha is hand-whisked with 80°C water until a vibrant emerald froth emerges."
  },
  {
    number: "02",
    title: "The Suspension",
    desc: "Micro-foamed oat milk is gently layered, creating the zero-gravity suspension zone."
  },
  {
    number: "03",
    title: "The Extraction",
    desc: "A double ristretto shot of dark-roast espresso is pulled directly over ice, cascading into the milk."
  }
];

export default function PreparationRitual() {
  return (
    <section className="w-full bg-[#050505] text-white py-32 px-6 md:px-16 border-t border-white/5">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-24">
          <motion.h3 
            className="text-emerald-400 font-mono tracking-widest text-sm uppercase mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            The Ritual
          </motion.h3>
          <motion.h2 
            className="text-4xl md:text-6xl font-bold tracking-tight text-white/90"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Orchestrating the void.
          </motion.h2>
        </div>

        <div className="relative space-y-24 before:absolute before:inset-0 before:ml-[28px] md:before:mx-auto md:before:translate-x-0 before:h-full before:w-[1px] before:bg-gradient-to-b before:from-emerald-500/50 before:via-white/10 before:to-transparent">
          {steps.map((step, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div 
                key={step.number}
                className={`relative flex items-center justify-between md:justify-normal ${isEven ? "md:flex-row-reverse" : "md:flex-row"}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
              >
                {/* Timeline dot */}
                <div className="absolute left-[28px] md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#050505] border-2 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)] z-10" />

                {/* Content */}
                <div className="ml-16 md:ml-0 md:w-5/12">
                  <div className={`flex flex-col ${isEven ? "md:items-start" : "md:items-end text-left md:text-right"}`}>
                    <span className="text-emerald-500/30 font-mono text-6xl font-bold mb-4">{step.number}</span>
                    <h4 className="text-2xl font-bold text-white/90 mb-2">{step.title}</h4>
                    <p className="text-white/50 text-lg leading-relaxed">{step.desc}</p>
                  </div>
                </div>

              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  );
}
