"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import ProductTabs from "../Components/ProductDetails/ProductTabs";
import Products from "../Components/Home/Products";
import CTASection from "../Components/Home/CTA";
import Link from "next/link";
export default function page() {
  return (
    <div>
      <section className="min-h-screen bg-[#020617] text-slate-200 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Interactive Gallery */}
          <div className="space-y-6">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="rounded-3xl border border-blue/10 bg-[#0b1021] p-4 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-blue/5 to-transparent" />
              <Image
                src="/images/bannerimage.png"
                alt="ICEMANZ Cooler"
                width={800}
                height={600}
                className="rounded-2xl w-full object-cover"
              />
            </motion.div>

            <div className="flex gap-4">
              {["/images/Walk-InCoolers.png", "/images/Walk-InCoolers.png"].map(
                (img, i) => (
                  <div
                    key={i}
                    className={`w-28 h-28 rounded-2xl border-2 transition-all cursor-pointer overflow-hidden ${i === 0 ? "border-blue shadow-[0_0_15px_rgba(59,130,246,0.3)]" : "border-slate-800 opacity-60 hover:opacity-100"}`}
                  >
                    <Image
                      src={img}
                      width={120}
                      height={120}
                      alt="thumb"
                      className="object-cover h-full w-full"
                    />
                  </div>
                ),
              )}
            </div>
          </div>

          {/* Right: Product Details */}
          <div className="flex flex-col">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-white italic tracking-tight mb-4">
                ICEMANZ Cooler or Freezer{" "}
                <span className="text-blue">(Quick Ship)</span>
              </h1>
              <p className="text-blue-300 font-medium tracking-wide">
                As the most affordable walk-in cooler provider nationwide, we
                understand that reliability and efficiency are vital to our
                customers’ operations. That’s why we offer top-tier,
                energy-efficient systems, along with complete services—from
                supply and installation to dedicated after-sales support.
              </p>
            </div>

            <div className="text-5xl font-black text-white mb-8 flex items-baseline gap-2">
              <span className="text-2xl font-normal text-slate-500">Now:</span>{" "}
              $000.00
            </div>

            <div className="space-y-4 text-slate-400 mb-10 border-l-4 border-blue/40 pl-6 py-2">
              <p>
                • <span className="text-white">Ready to ship:</span> 36-48 hours
                delivery.
              </p>
              <p>
                • <span className="text-white">Modular panels:</span> Simple
                cam-lock assembly.
              </p>
              <p>
                • <span className="text-white">Flexible layout:</span> Top-Mount
                or Remote refrigeration.
              </p>
              <p>
                •{" "}
                <span className="text-white">
                  Top-Mount or Remote Refrigeration:
                </span>{" "}
                adaptable for your installation needs.
              </p>
              <p>
                • <span className="text-white">10-year panel warranty : </span>{" "}
                dependable quality you can trust.
              </p>
            </div>

            {/* Configurator Box */}
            <div className="bg-[#0b1021] border border-blue/20 rounded-[2rem] p-8 shadow-xl backdrop-blur-md">
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href={'/cart'} className="flex-1 text-center py-5 bg-blue hover:bg-blue/60 text-white font-black rounded-2xl transition-all shadow-[0_10px_25px_rgba(37,99,235,0.4)] active:scale-95 uppercase tracking-wider">
                  Add to Cart
                </Link>
                <button className="flex-1 py-5 border-2 border-slate-700 hover:border-blue text-white font-bold rounded-2xl transition-all active:scale-95 uppercase tracking-wider">
                  Save to Wishlist
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ProductTabs />
      <Products />
      <CTASection />
    </div>
  );
}
