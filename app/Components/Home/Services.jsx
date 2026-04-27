"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Services() {
  const services = [
    {
      title: "Installation",
      desc: "ICEMANZ provides professional installation for walk-in coolers, freezers, and HVAC systems. Our skilled team ensures maximum efficiency and long-term performance.",
    },
    {
      title: "Maintenance and After Sales Service",
      desc: "Maximize uptime and boost efficiency with ICEMANZ’s expert maintenance and rapid after-sales support. Stay cool, stay confident.",
    },
    {
      title: "Engineering Design and Application",
      desc: "Every cooler and freezer is backed by smart engineering. We provide custom designs, accurate load calculations, and ongoing technical guidance you can trust.",
    },
  ];

  return (
    <section id="services" className="w-full bg-[#020617] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl font-semibold text-white tracking-tight">
            Our Services
          </h2>
          <div className="mt-4 w-20 h-1 rounded-full bg-blue shadow-[0_0_15px_rgba(59,130,246,0.6)]" />
        </div>

        <div className="flex flex-col gap-10">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className={`flex flex-col sm:flex-row items-center gap-10 p-8 sm:p-10 rounded-3xl border border-blue/10 bg-[#0b1021] shadow-[0_0_15px_rgba(0,0,0,0.3)] hover:border-blue/40 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all duration-500 ${i % 2 !== 0 ? "sm:flex-row-reverse justify-between" : ""}`}
            >
              {/* Image Container with Glow */}
              <div className="shrink-0 relative">
                <div className="w-48 h-48 rounded-full bg-blue/10 flex items-center justify-center border border-blue/20 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                  <Image
                    src="/images/Walk-InCoolers.png"
                    alt={service.title}
                    width={150}
                    height={150}
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Text */}
              <div className="flex flex-col gap-4 text-center sm:text-left">
                <h3 className="text-2xl font-bold text-white">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed max-w-2xl">
                  {service.desc}
                </p>
                <div>
                  <button className="px-6 py-2.5 bg-blue hover:bg-blue text-white text-sm font-semibold rounded-xl transition-all shadow-[0_0_10px_rgba(37,99,235,0.3)] hover:shadow-[0_0_20px_rgba(37,99,235,0.5)]">
                    Learn More
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
