"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ShoppingCart, User, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "#services" },
    { name: "Products", href: "/productDetails" },
    { name: "Blog", href: "/blog" },
    { name: "Solutions", href: "/solutions" },
    { name: "Contact", href: "/contact" },
    { name: "Quote", href: "/quote" },
  ];

  return (
    <header className="w-full bg-[#020617] relative">
      {/* ── Top Bar ── */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4 md:gap-6">
          {/* Hamburger (Mobile Only) */}
          <button
            onClick={() => setIsOpen(true)}
            className="lg:hidden p-2 text-white hover:bg-white/5 rounded-lg"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo */}
          <Link href="/" className="shrink-0">
            <Image
              src="/images/icemanz.png"
              alt="Icemanz Logo"
              width={100}
              height={60}
              className="object-contain brightness-200 md:w-[120px]"
            />
          </Link>

          {/* Search Bar (Hidden on Mobile, shown on MD+) */}
          <div className="hidden md:flex flex-1 items-center border border-white/10 rounded-lg overflow-hidden max-w-2xl bg-[#0b1021] focus-within:border-blue-500 transition-colors">
            <input
              type="text"
              placeholder="What are you looking for?"
              className="flex-1 px-4 py-2 text-sm bg-transparent text-white outline-none placeholder-gray-500"
            />
            <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2.5 text-white transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Icons Area */}
          <div className="flex items-center gap-3 md:gap-6 shrink-0 text-white">
            <Link
              href="/signup"
              className="flex items-center gap-2 hover:text-blue-400 transition-colors"
            >
              <User className="w-5 h-5" />
              <span className="text-sm font-medium hidden lg:block">
                Account
              </span>
            </Link>

            <Link href="/cart" className="flex items-center gap-2 group">
              <div className="relative">
                <ShoppingCart className="w-6 h-6 group-hover:text-blue-400 transition-colors" />
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  0
                </span>
              </div>
              <span className="text-sm font-medium hidden sm:block group-hover:text-blue-400 transition-colors">
                Cart
              </span>
            </Link>
          </div>
        </div>

        {/* Mobile Search Bar (Only shown on small screens) */}
        <div className="mt-4 md:hidden flex items-center border border-white/10 rounded-lg overflow-hidden bg-[#0b1021]">
          <input
            type="text"
            placeholder="Search..."
            className="flex-1 px-4 py-2 text-sm bg-transparent text-white outline-none"
          />
          <button className="bg-blue-600 p-2 text-white">
            <Search className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* ── Desktop Navigation (Sticky) ── */}
      <div className="sticky top-0 z-40 w-full px-4 hidden lg:block">
        <nav className="max-w-7xl mx-auto relative group">
          <div className="relative bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
            <ul className="flex items-center justify-between px-6">
              {navLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="relative block text-gray-300 text-sm font-medium px-4 py-5 hover:text-white transition-all duration-300 group/link"
                  >
                    <span className="relative z-10">{item.name}</span>
                    <div className="absolute inset-x-2 bottom-0 h-[2px] bg-blue-500 scale-x-0 group-hover/link:scale-x-100 transition-transform duration-300 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>

      {/* ── Mobile Side Drawer (Left Slide) ── */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[280px] bg-[#0b1021] z-[70] p-6 shadow-2xl border-r border-white/10 flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <Image
                  src="/images/icemanz.png"
                  alt="Logo"
                  width={80}
                  height={40}
                  className="brightness-200"
                />
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white p-1"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="flex flex-col gap-2">
                {navLinks.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-gray-300 hover:text-blue-400 py-3 text-lg font-medium border-b border-white/5 transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>

              <div className="mt-auto pt-6">
                <Link
                  href="/quote"
                  className="block w-full text-center bg-blue-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-blue-600/20"
                >
                  Get a Quote
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
