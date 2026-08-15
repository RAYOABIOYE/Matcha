"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Leaf, Coffee, Droplets } from "lucide-react";

const ingredients = [
  {
    icon: <Leaf className="w-8 h-8 text-emerald-400" />,
    title: "Ceremonial Matcha",
    description: "Shade-grown, stone-ground, and vibrant green. Sourced directly from Uji, Japan."
  },
  {
    icon: <Coffee className="w-8 h-8 text-amber-600" />,
    title: "Signature Espresso",
    description: "Deep, complex, zero acidity. A dark roast profile designed to punch through the matcha."
  },
  {
    icon: <Droplets className="w-8 h-8 text-blue-200" />,
    title: "Velvet Milk",
    description: "Micro-foamed to perfection, creating the ideal canvas for our zero-gravity suspension."
  }
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" }
  }
};

export default function IngredientsSection() {
  return (
    <section className="w-full bg-[#050505] text-white py-32 px-6 md:px-16 border-t border-white/5 relative overflow-hidden">
      
      {/* Background ambient particles (visual only) */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-20 left-1/4 w-3 h-3 rounded-full bg-emerald-500 blur-sm" />
        <div className="absolute bottom-40 right-1/4 w-4 h-4 rounded-full bg-amber-500 blur-sm" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full bg-emerald-900/10 blur-3xl -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="text-center mb-24">
          <motion.h2 
            className="text-4xl md:text-6xl font-bold tracking-tight text-white/90"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            The Anatomy of the Void.
          </motion.h2>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {ingredients.map((item) => (
            <motion.div 
              key={item.title}
              variants={itemVariants}
              whileHover={{ 
                y: -10, 
                scale: 1.02,
                boxShadow: "0 20px 40px -10px rgba(16, 185, 129, 0.15)",
                borderColor: "rgba(255,255,255,0.15)"
              }}
              className="flex flex-col items-center text-center space-y-6 p-8 rounded-3xl bg-white/[0.02] border border-white/5 transition-colors cursor-default relative overflow-hidden group"
            >
              {/* Subtle hover gradient inside card */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="p-4 rounded-2xl bg-[#050505] border border-white/5 relative z-10">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold text-white/90 relative z-10">{item.title}</h3>
              <p className="text-white/50 leading-relaxed relative z-10">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
