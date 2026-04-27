"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProductTabs() {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "OVERVIEW" },
    { id: "warranty", label: "WARRANTY INFORMATION" },
  ];

  return (
    <section className="bg-[#020617] pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Tab Triggers */}
        <div className="flex gap-1 mb-0 ml-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-8 py-3 text-sm font-bold tracking-wider transition-all duration-300 rounded-t-xl border-t border-x ${
                activeTab === tab.id
                  ? "bg-[#0b1021] text-blue border-blue/30 shadow-[0_-4px_15px_rgba(59,130,246,0.1)]"
                  : "bg-transparent text-slate-500 border-transparent hover:text-slate-300"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTabLine"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue shadow-[0_0_10px_rgba(59,130,246,0.8)]"
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content Box */}
        <div className="relative rounded-2xl border border-blue/20 bg-[#0b1021]/60 backdrop-blur-xl p-8 md:p-12 shadow-2xl overflow-hidden">
          {/* Subtle Background Glow */}
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue/10 blur-[100px] rounded-full" />

          <AnimatePresence mode="wait">
            {activeTab === "overview" ? (
              <motion.div
                key="overview"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3 }}
                className="relative z-10"
              >
                <h3 className="text-xl font-bold text-white mb-6 tracking-wide uppercase border-b border-slate-800 pb-4">
                  Product Description
                </h3>

                <div className="space-y-6 text-slate-300 leading-relaxed">
                  <p className="text-lg text-blue-100/80">
                    ICEMANZ® Quick-Ship Walk-In Cooler & Freezer.{" "}
                    <span className="text-blue font-semibold">
                      Fast. Reliable. Built for Performance.
                    </span>
                  </p>

                  <p>
                    The new ICEMANZ® Quick-Ship Walk-In Coolers and Freezers
                    deliver top-quality cooling solutions with speed and ease.
                  </p>

                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                    {[
                      "Heavy-duty stainless steel construction",
                      "Self-closing, modular design with magnetic gaskets",
                      "Interchangeable with standard wall panels",
                      "Diamond kick-plates included for protection",
                      "Custom sizes available (36in to 56in widths)",
                      "10-year warranty ensuring quality assurance",
                      "Standard lead time of 4 weeks for custom items",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 group">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue shadow-[0_0_8px_rgba(59,130,246,1)] group-hover:scale-125 transition-transform" />
                        <span className="group-hover:text-white transition-colors">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-8 pt-6 border-t border-slate-800 text-sm italic text-slate-500">
                    Upgrade your cooling system today with the Coolstructures
                    Walk-in Cooler Door, a trusted solution for reliable
                    performance.
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="warranty"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3 }}
                className="relative z-10"
              >
                <h3 className="text-xl font-bold text-white mb-6 tracking-wide uppercase border-b border-slate-800 pb-4">
                  Warranty Information
                </h3>
                <div className="bg-blue-900/10 border border-blue/20 rounded-xl p-6 text-slate-300">
                  <p className="mb-4 font-semibold text-blue">
                    10-YEAR STRUCTURAL WARRANTY
                  </p>
                  <p>
                    Our panels are warranted to be free from defects in
                    materials and workmanship under normal use and service for a
                    period of ten years from the date of installation.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
