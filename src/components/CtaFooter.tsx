"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CtaFooter() {
  return (
    <>
      {/* Deep Gradient CTA Section */}
      <section className="relative w-full py-48 px-6 md:px-16 overflow-hidden bg-[#050505]">
        {/* Deep ambient glow - Animated */}
        <motion.div 
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-900/20 via-[#050505] to-[#050505] opacity-70 pointer-events-none"
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 8, ease: "easeInOut", repeat: Infinity }}
        />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
          <motion.h2 
            className="text-6xl md:text-8xl font-bold tracking-tighter text-white/90 mb-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Experience the <span className="text-emerald-400 italic font-serif pr-4">Void.</span>
          </motion.h2>
          
          <motion.p 
            className="text-xl md:text-2xl text-white/50 mb-12 max-w-2xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            Join the waitlist for the Zero Gravity Matcha Espresso launch. Limited batches curated weekly.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center max-w-md"
          >
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white placeholder:text-white/30 focus:outline-none focus:border-emerald-500/50 transition-colors"
            />
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold rounded-full transition-colors whitespace-nowrap shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]"
            >
              <span>Join Waitlist</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="w-full bg-[#050505] border-t border-white/5 py-12 px-6 md:px-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="flex items-center gap-2 text-white/50 text-sm font-mono uppercase tracking-widest">
            <span className="text-emerald-500">◆</span> Zero Gravity
          </div>

          <div className="flex gap-6 text-sm font-mono tracking-widest">
            <a href="#" className="text-white/30 hover:text-white/70 transition-colors">
              INSTAGRAM
            </a>
            <a href="#" className="text-white/30 hover:text-white/70 transition-colors">
              X
            </a>
            <a href="#" className="text-white/30 hover:text-white/70 transition-colors">
              GITHUB
            </a>
          </div>

          <div className="text-white/30 text-sm">
            © {new Date().getFullYear()} Matcha Void. All rights reserved.
          </div>
          
        </div>
      </footer>
    </>
  );
}
