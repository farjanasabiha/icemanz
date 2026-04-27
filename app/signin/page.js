"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";

export default function SignIn() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue/10 blur-[120px] rounded-full" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md z-10"
      >
        <div className="bg-[#0b1021]/60 backdrop-blur-2xl border border-white/10 p-8 rounded-[2.5rem] shadow-2xl">
          <h1 className="text-3xl font-bold text-white text-center mb-10 italic">
            Welcome Back
          </h1>

          <form className="space-y-6">
            <div>
              <label className="block text-[15px] uppercase tracking-widest text-blue font-semibold mb-2 ml-1">
                Email Address
              </label>
              <input
                type="email"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue outline-none transition-all"
                placeholder="name@company.com"
              />
            </div>

            <div className="relative">
              <div className="flex justify-between mb-2 ml-1">
                <label className="block text-[15px] uppercase tracking-widest text-blue font-semibold">
                  Password
                </label>
                <Link
                  href="#"
                  className="text-[10px] text-slate-500 hover:text-blue uppercase tracking-widest"
                >
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue outline-none transition-all"
                  placeholder="••••••••"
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

            <button className="w-full py-4 bg-blue hover:bg-blue text-white font-bold rounded-xl shadow-[0_10px_20px_rgba(37,99,235,0.3)] transition-all">
              SIGN IN
            </button>
          </form>
          <p className="text-center mt-8 text-slate-400 text-sm">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="text-blue font-bold hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
