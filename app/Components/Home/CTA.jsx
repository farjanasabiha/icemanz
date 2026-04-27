"use client";
import React from "react";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="w-full py-20 px-6 bg-[#020817]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          // Added relative and overflow-hidden for the image containment
          className="relative overflow-hidden rounded-3xl border border-blue/50 shadow-[0_0_25px_rgba(59,130,246,0.3)] min-h-[400px] flex items-center justify-center"
        >
          {/* The Blue Glow Effect */}
          <div className="absolute -top-10 -left-10 w-74 h-64 bg-blue/70 blur-[50px] rounded-full group-hover:bg-blue/50 hover:blur-[80px] transition-colors" />

          {/* Background Image: Left-Aligned */}
          <div
            className="absolute inset-0 bg-cover bg-left-top z-0"
            style={{ backgroundImage: "url('/images/bannerimage.png')" }}
          />

          {/* Dark Overlay (Darkens the image for text readability) */}
          <div className="absolute inset-0 bg-[#020817]/70 z-0" />

          {/* Centered Content */}
          <div className="relative z-10 py-12 sm:py-20 flex flex-col items-center text-center max-w-2xl">
            <h2 className="text-3xl sm:text-7xl font-bold text-white mb-6 tracking-tight">
              Need a Custom Cooling System?
            </h2>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              ICEMANZ is your trusted partner for reliable and efficient
              refrigeration systems—built for supermarkets, restaurants, retail
              outlets, and warehouses. We offer a complete, hassle-free
              experience with expert support at every step.
            </p>

            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 20px rgba(59,130,246,0.6)",
              }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-blue hover:bg-blue text-white font-bold rounded-lg transition-all duration-300"
            >
              [ Request Quote ]
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
