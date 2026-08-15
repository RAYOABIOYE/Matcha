"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const notes = [
  {
    title: "Earthy",
    desc: "A bright, verdant base note from shade-grown Uji leaves.",
    color: "text-emerald-400"
  },
  {
    title: "Bold",
    desc: "Deep cocoa and molasses undercurrents from the dark-roast espresso.",
    color: "text-amber-600"
  },
  {
    title: "Velvety",
    desc: "A rich, micro-foamed bridge that binds the two dimensions together.",
    color: "text-white"
  }
];

export default function TastingNotesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Parallax offsets that spread out to prevent overlapping on any device
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, 0]);

  return (
    <section 
      ref={containerRef}
      className="relative w-full bg-[#050505] text-white py-40 overflow-hidden border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-16 relative z-10">
        
        <div className="flex-1 space-y-6">
          <motion.h3 
            className="text-emerald-400 font-mono tracking-widest text-sm uppercase"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            The Flavor Profile
          </motion.h3>
          <motion.h2 
            className="text-5xl md:text-7xl font-bold tracking-tight text-white/90 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            A complex <br/> topography of taste.
          </motion.h2>
        </div>

        <div className="flex-1 w-full space-y-24 pt-16 md:pt-0">
          {notes.map((note, idx) => {
            const yTransform = idx === 0 ? y1 : idx === 1 ? y2 : y3;
            return (
              <motion.div 
                key={note.title}
                style={{ y: yTransform }}
                className="relative"
              >
                <motion.h4 
                  className={`text-4xl md:text-6xl font-bold ${note.color} mb-4`}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: idx * 0.2 }}
                >
                  {note.title}.
                </motion.h4>
                <motion.p 
                  className="text-xl text-white/50 max-w-sm"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: idx * 0.2 + 0.2 }}
                >
                  {note.desc}
                </motion.p>
              </motion.div>
            )
          })}
        </div>

      </div>

      {/* Ambient background typography */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-bold text-white/[0.02] whitespace-nowrap select-none pointer-events-none"
        style={{ x: useTransform(scrollYProgress, [0, 1], ["-10%", "-50%"]) }}
      >
        TASTING NOTES
      </motion.div>
    </section>
  );
}
