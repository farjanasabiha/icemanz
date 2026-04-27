"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, CreditCard, Truck, ShieldCheck } from "lucide-react";

export default function checkout() {
  return (
    <div className="min-h-screen bg-[#020617] text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Navigation Back */}
        <Link
          href="/cart"
          className="flex items-center gap-2 text-slate-400 hover:text-blue transition-colors mb-8 group"
        >
          <ChevronLeft
            size={20}
            className="group-hover:-translate-x-1 transition-transform"
          />
          <span className="text-sm font-bold tracking-widest uppercase">
            Back to Cart
          </span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* ── LEFT COLUMN: FORMS ── */}
          <div className="lg:col-span-8 space-y-8">
            <section className="space-y-6">
              <div className="flex items-center gap-4 border-b border-white/5 pb-4">
                <div className="w-8 h-8 rounded-full bg-blue flex items-center justify-center text-sm font-bold">
                  1
                </div>
                <h2 className="text-2xl font-bold italic tracking-tight">
                  Shipping Information
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-blue font-black ml-1">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-blue font-black ml-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue transition-all"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-blue font-black ml-1">
                    Street Address
                  </label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-blue font-black ml-1">
                    City
                  </label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-blue font-black ml-1">
                    Zip Code
                  </label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue transition-all"
                  />
                </div>
              </div>
            </section>

            <section className="space-y-6">
              <div className="flex items-center gap-4 border-b border-white/5 pb-4">
                <div className="w-8 h-8 rounded-full bg-blue flex items-center justify-center text-sm font-bold">
                  2
                </div>
                <h2 className="text-2xl font-bold italic tracking-tight">
                  Payment Method
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="relative flex items-center gap-4 p-4 rounded-2xl bg-white/5 border-2 border-blue cursor-pointer group">
                  <CreditCard className="text-blue" />
                  <span className="font-bold text-sm tracking-wide">
                    Credit Card
                  </span>
                  <input
                    type="radio"
                    name="payment"
                    className="absolute right-4 accent-blue"
                    defaultChecked
                  />
                </label>
                <label className="relative flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 cursor-pointer transition-all">
                  <Image
                    src="/images/paypal-icon.png"
                    width={20}
                    height={20}
                    alt="PayPal"
                    className="opacity-70"
                  />
                  <span className="font-bold text-sm tracking-wide text-slate-400">
                    PayPal
                  </span>
                  <input
                    type="radio"
                    name="payment"
                    className="absolute right-4 accent-blue"
                  />
                </label>
              </div>

              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-blue font-black ml-1">
                    Card Number
                  </label>
                  <input
                    type="text"
                    placeholder="0000 0000 0000 0000"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue transition-all"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-blue font-black ml-1">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-blue font-black ml-1">
                      CVC
                    </label>
                    <input
                      type="text"
                      placeholder="123"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue transition-all"
                    />
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* ── RIGHT COLUMN: SUMMARY (Sticky) ── */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="bg-[#0b1021]/80 backdrop-blur-2xl border border-blue/20 rounded-[2rem] p-8 shadow-2xl relative overflow-hidden">
                {/* Decorative Glow */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue/20 blur-3xl rounded-full" />

                <h3 className="text-xl font-bold mb-6 italic border-b border-white/5 pb-4">
                  Order Summary
                </h3>

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center group">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-white/5 rounded-lg overflow-hidden border border-white/10">
                        {/* Product Image Placeholder */}
                      </div>
                      <div>
                        <p className="text-sm font-bold">ICEMANZ Cooler</p>
                        <p className="text-[10px] text-slate-500">Qty: 1</p>
                      </div>
                    </div>
                    <span className="text-sm font-bold">$000.00</span>
                  </div>
                </div>

                <div className="space-y-3 border-t border-white/5 pt-6 text-sm font-medium">
                  <div className="flex justify-between text-slate-400">
                    <span>Subtotal</span>
                    <span>$000.00</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Shipping</span>
                    <span>$420.00</span>
                  </div>
                  <div className="flex justify-between text-xl font-black text-white pt-4">
                    <span>Total</span>
                    <span className="text-blue">$420.00</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-8 py-5 bg-blue hover:bg-blue text-white font-black rounded-2xl shadow-[0_10px_30px_rgba(37,99,235,0.4)] transition-all uppercase tracking-widest"
                >
                  Confirm Order
                </motion.button>

                <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-slate-500 uppercase tracking-widest">
                  <ShieldCheck size={14} className="text-blue" />
                  Secure SSL Encrypted Checkout
                </div>
              </div>

              {/* Trust Badge Section */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center text-center gap-2">
                  <Truck size={20} className="text-blue" />
                  <p className="text-[10px] font-bold text-slate-400">
                    FAST SHIPPING
                  </p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center text-center gap-2">
                  <ShieldCheck size={20} className="text-blue" />
                  <p className="text-[10px] font-bold text-slate-400">
                    10Y WARRANTY
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
