"use client";
import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="w-full bg-[#020617] border-t border-blue/20 text-gray-400 relative overflow-hidden"
    >
      {/* Decorative Blue Glow */}
      <div className="absolute top-0 left-1/4 w-1/3 h-64 bg-blue/5 blur-[120px] rounded-full" />

      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 relative z-10">
        {/* Column 1 */}
        <div className="flex flex-col gap-6">
          <h4 className="text-white text-sm font-bold tracking-widest uppercase">
            Stay Connected
          </h4>
          <p className="text-sm leading-relaxed">
            Get the latest updates on refrigeration solutions and special offers
            from ICEMANZ.
          </p>

          <div className="flex items-stretch bg-blue-950/20 border border-blue/20 rounded-lg p-1">
            <input
              type="email"
              placeholder="Email Address"
              className="bg-transparent flex-1 text-sm text-white px-3 outline-none"
            />
            <button className="bg-blue hover:bg-blue text-white text-sm font-semibold px-4 py-2 rounded-md transition-all shadow-[0_0_10px_rgba(37,99,235,0.4)]">
              Sign-Up
            </button>
          </div>
        </div>

        {/* Column 2 */}
        <div className="flex flex-col gap-5">
          <h4 className="text-white text-sm font-bold tracking-widest uppercase">
            About ICEMANZ
          </h4>
          <p className="text-sm leading-relaxed">
            ICEMANZ is your trusted partner for reliable and efficient
            refrigeration systems. Expert support at every step.
          </p>
          <Link
            href="/pages/about"
            className="text-blue hover:text-white transition-colors duration-200"
          >
            Learn More About Us ›
          </Link>
        </div>

        {/* Column 3 */}
        <div className="flex flex-col gap-5">
          <h4 className="text-white text-sm font-bold tracking-widest uppercase">
            Quick Links
          </h4>
          <div className="grid grid-cols-2 gap-x-6 gap-y-3">
            {[
              "Home",
              "About",
              "Services",
              "Products",
              "Support",
              "Contact",
            ].map((link) => (
              <Link
                key={link}
                href="#"
                className="hover:text-blue text-sm transition-all duration-200 hover:translate-x-1"
              >
                {link} ›
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8 border-t border-blue/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
        <p>© 2026 ICEMANZ • Your Trusted Refrigeration Partner</p>
        <div className="flex items-center gap-6">
          <Link href="#" className="hover:text-blue">
            Privacy Policy
          </Link>
          <Link
            href="#"
            className="border border-blue/30 hover:border-blue hover:text-white px-3 py-1 rounded transition-colors"
          >
            Sitemap
          </Link>
        </div>
      </div>
    </motion.footer>
  );
}
