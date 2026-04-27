"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function productDetails() {
  return (
    <div className="w-full bg-[#020617] py-12 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-8 sm:p-12 flex flex-col md:flex-row items-center gap-10"
      >
        {/* Blue Glow Effect Background */}
        <div className="absolute top-1/2 -right-20 -translate-y-1/2 w-80 h-80 bg-blue/20 blur-[100px] rounded-full" />

        <div className="flex-1 z-10 text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">
            Need a Custom Cooling <br /> System?
          </h2>
          <p className="text-blue-100/60 text-lg mb-8 max-w-lg">
            Commercial ice systems built, including coolers and ice equipment
            for commercial use.
          </p>
          <button className="px-8 py-3 bg-blue hover:bg-blue text-white font-bold rounded-xl shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all duration-300 transform hover:scale-105">
            [ Request Quote ]
          </button>
        </div>

        <div className="flex-1 relative z-10">
          <div className="relative group">
            {/* Neon Vertical Line Effect */}
            <div className="absolute -left-4 top-0 bottom-0 w-1 bg-blue shadow-[0_0_15px_rgba(59,130,246,0.8)] rounded-full" />
            <Image
              src="/images/ice-machine.png"
              alt="Cooling System"
              width={500}
              height={400}
              className="rounded-lg object-contain group-hover:brightness-110 transition-all duration-500"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
