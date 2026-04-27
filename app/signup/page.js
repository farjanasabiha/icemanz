"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";

export default function SignUp() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue/5 blur-[150px] rounded-full" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg z-10"
      >
        <div className="bg-[#0b1021]/60 backdrop-blur-2xl border border-white/10 p-10 rounded-[2.5rem] shadow-2xl">
          <h1 className="text-3xl font-bold text-white text-center mb-8 italic tracking-tight">
            Create Account
          </h1>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-1">
              <label className="block text-[15px] uppercase tracking-widest text-blue font-semibold mb-2 ml-1">
                First Name
              </label>
              <input
                type="text"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue outline-none transition-all"
              />
            </div>
            <div className="md:col-span-1">
              <label className="block text-[15px] uppercase tracking-widest text-blue font-semibold mb-2 ml-1">
                Last Name
              </label>
              <input
                type="text"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue outline-none transition-all"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-[15px] uppercase tracking-widest text-blue font-semibold mb-2 ml-1">
                Email
              </label>
              <input
                type="email"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue outline-none transition-all"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-[15px] uppercase tracking-widest text-blue font-semibold mb-2 ml-1">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue outline-none transition-all"
                  placeholder="Min. 8 characters"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-blue transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button className="md:col-span-2 mt-4 py-4 bg-blue hover:bg-blue text-white font-bold rounded-xl shadow-[0_10px_20px_rgba(37,99,235,0.3)] transition-all">
              GET STARTED
            </button>
          </form>
          <div className="mt-8 pt-6 border-t border-white/5 text-center">
            <p className="text-slate-400 text-sm">
              Already have an account?{" "}
              <Link
                href="/signin"
                className="text-blue font-bold hover:underline"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
