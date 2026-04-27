"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const features = [
  {
    title: "Less Time in the Chair",
    desc: "Justo nec amet ut ut egestas dictum nec tempus leo vevel fringilla. Eu semper velit tristique semper.",
    color: "blue",
    icon: (
      <path d="M6 2v6a2 2 0 002 2h8a2 2 0 002-2V2M4 22h16M8 14v8M16 14v8M4 10h16" />
    ),
  },
  {
    title: "More Efficient",
    desc: "Justo nec amet ut ut egestas dictum nec tempus leo vevel fringilla. Eu semper velit tristique semper.",
    color: "purple",
    icon: (
      <path d="M12 2C8 2 5 5 5 8c0 2 .5 3.5 1 5l1 9h2l1-5h4l1 5h2l1-9c.5-1.5 1-3 1-5 0-3-3-6-7-6z" />
    ),
  },
  {
    title: "Longer Lasting",
    desc: "Justo non dolor lacus ac egestas dictum, sed tempus nec amet fringilla. Eu semper velit tristique.",
    color: "red",
    icon: (
      <>
        <path d="M12 2C8 2 5 5 5 8c0 2 .5 3.5 1 5l1 9h2l1-5h4l1 5h2l1-9c.5-1.5 1-3 1-5 0-3-3-6-7-6z" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
  },
  {
    title: "More Comfortable Experience",
    desc: "Justo non dolor lacus ac egestas dictum, sed tempus nec amet fringilla. Eu semper velit tristique.",
    color: "green",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="2.5" />
        <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="2.5" />
      </>
    ),
  },
];

export default function WhyChooseUs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <section className="w-full bg-[#020617] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl font-semibold text-white tracking-tight">
            Why Choose Us?
          </h2>
          <div className="mt-4 w-20 h-1 rounded-full bg-blue shadow-[0_0_15px_rgba(59,130,246,0.6)]" />
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-16 cursor-pointer">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="flex flex-col gap-8 w-full lg:w-1/2"
          >
            {features.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                // The 'before' pseudo-element creates the bottom-left light source
                className="relative overflow-hidden flex items-start gap-4 group p-4 rounded-2xl border border-blue/20 bg-[#0b1021] shadow-[0_0_15px_rgba(59,130,246,0.1)] hover:border-blue/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)] transition-all duration-300
  before:absolute before:bottom-[-20px] before:left-[-20px] before:w-[120px] before:h-[120px] before:bg-blue/10 before:blur-[40px] before:rounded-full before:transition-all before:duration-500 group-hover:before:bg-blue/20 group-hover:before:w-[180px] group-hover:before:h-[180px]"
              >
                {/* The Blue Glow Effect */}
                <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-blue/30 blur-[30px] rounded-full group-hover:bg-blue/50 hover:blur-[80px] transition-colors" />
                {/* Icon Container */}
                <div
                  className={`shrink-0 w-12 h-12 rounded-xl bg-${item.color}-500/10 border border-${item.color}-500/30 flex items-center justify-center 
                  shadow-[0_0_15px_rgba(59,130,246,0.3)] 
                  group-hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] 
                  group-hover:border-${item.color}-400 
                  transition-all duration-300`}
                >
                  <svg
                    className={`w-6 h-6 text-${item.color}-400`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {item.icon}
                  </svg>
                </div>

                <div className="relative z-10">
                  <h3 className="text-[18px] font-bold text-white mb-1 group-hover:text-blue-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 flex justify-center relative"
          >
            <div className="absolute inset-0 bg-blue/10 blur-[100px] rounded-full" />
            <Image
              src="/images/Walk-InCoolers.png"
              alt="Walk In Coolers"
              width={660}
              height={600}
              className="relative z-10 w-[300px] sm:w-[400px] lg:w-[600px] drop-shadow-[0_0_40px_rgba(59,130,246,0.3)]"
              priority
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
