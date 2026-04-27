"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

/* ─── Ice Cube Component ─────────────────────────────────────── */
function IceCube({ style, size = 28, delay = 0, duration = 8, rotate = 15 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotate: 0 }}
      animate={{
        opacity: [0, 0.85, 0.85, 0],
        y: [60, -20, -80, -160],
        rotate: [0, rotate, -rotate * 0.5, rotate * 1.2],
        scale: [0.6, 1, 0.95, 0.7],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
        times: [0, 0.2, 0.7, 1],
      }}
      style={{
        position: "absolute",
        width: size,
        height: size,
        pointerEvents: "none",
        ...style,
      }}
    >
      {/* Ice cube SVG — glassy translucent look */}
      <svg viewBox="0 0 40 40" width={size} height={size} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={`iceFace-${delay}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(186,230,253,0.75)" />
            <stop offset="100%" stopColor="rgba(103,232,249,0.35)" />
          </linearGradient>
          <linearGradient id={`iceTop-${delay}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(224,242,254,0.9)" />
            <stop offset="100%" stopColor="rgba(125,211,252,0.5)" />
          </linearGradient>
          <linearGradient id={`iceSide-${delay}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(56,189,248,0.4)" />
            <stop offset="100%" stopColor="rgba(14,116,144,0.3)" />
          </linearGradient>
        </defs>
        {/* Front face */}
        <polygon points="6,14 26,14 26,36 6,36" fill={`url(#iceFace-${delay})`} stroke="rgba(186,230,253,0.5)" strokeWidth="0.5" />
        {/* Top face */}
        <polygon points="6,14 14,6 34,6 26,14" fill={`url(#iceTop-${delay})`} stroke="rgba(224,242,254,0.6)" strokeWidth="0.5" />
        {/* Right face */}
        <polygon points="26,14 34,6 34,28 26,36" fill={`url(#iceSide-${delay})`} stroke="rgba(56,189,248,0.4)" strokeWidth="0.5" />
        {/* Shine */}
        <line x1="10" y1="17" x2="14" y2="24" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="13" y1="15" x2="16" y2="18" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}

/* ─── Frost/Crack SVG overlay ────────────────────────────────── */
function FrostOverlay() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity: 0.06, zIndex: 1 }}
    >
      {/* Corner frost crystals */}
      <g stroke="rgba(186,230,253,0.9)" strokeWidth="0.6" fill="none">
        {/* Top-left */}
        <line x1="0" y1="0" x2="120" y2="80" />
        <line x1="0" y1="0" x2="80" y2="130" />
        <line x1="0" y1="0" x2="50" y2="40" />
        <line x1="50" y1="0" x2="100" y2="60" />
        <line x1="0" y1="50" x2="60" y2="90" />
        {/* Branch lines TL */}
        <line x1="40" y1="26" x2="60" y2="20" />
        <line x1="40" y1="26" x2="30" y2="45" />
        <line x1="70" y1="50" x2="90" y2="40" />
        <line x1="70" y1="50" x2="55" y2="70" />

        {/* Bottom-right */}
        <line x1="100%" y1="100%" x2="calc(100% - 120px)" y2="calc(100% - 80px)" />
        <line x1="100%" y1="100%" x2="calc(100% - 80px)" y2="calc(100% - 130px)" />
        <line x1="100%" y1="100%" x2="calc(100% - 50px)" y2="calc(100% - 40px)" />
      </g>
    </svg>
  );
}

/* ─── Snowflake particle ─────────────────────────────────────── */
function Snowflake({ x, delay, duration }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: [0, 0.6, 0.6, 0], y: ["0vh", "100vh"], x: [0, Math.random() * 40 - 20] }}
      transition={{ duration, delay, repeat: Infinity, ease: "linear" }}
      style={{ position: "absolute", left: x, top: 0, pointerEvents: "none", zIndex: 2, fontSize: 10, color: "rgba(186,230,253,0.7)" }}
    >
      ❄
    </motion.div>
  );
}

/* ─── Main Hero ──────────────────────────────────────────────── */
export default function Hero() {
  const iceCubes = [
    { style: { left: "5%", bottom: "8%" },  size: 22, delay: 0,   duration: 9,  rotate: 18 },
    { style: { left: "12%", bottom: "3%" }, size: 32, delay: 1.5, duration: 11, rotate: -22 },
    { style: { left: "20%", bottom: "12%" },size: 18, delay: 3,   duration: 8,  rotate: 30 },
    { style: { left: "3%", bottom: "20%" }, size: 26, delay: 4.5, duration: 10, rotate: -15 },
    { style: { right: "8%", bottom: "6%" }, size: 30, delay: 0.8, duration: 10, rotate: 20 },
    { style: { right: "18%", bottom: "2%" },size: 20, delay: 2.2, duration: 9,  rotate: -25 },
    { style: { right: "3%", bottom: "18%" },size: 24, delay: 3.8, duration: 12, rotate: 12 },
    { style: { left: "35%", bottom: "0%" }, size: 16, delay: 1.2, duration: 7,  rotate: 35 },
    { style: { left: "50%", bottom: "5%" }, size: 28, delay: 5.5, duration: 11, rotate: -18 },
    { style: { right: "30%", bottom: "8%" },size: 14, delay: 2.7, duration: 8,  rotate: 28 },
  ];

  const snowflakes = Array.from({ length: 18 }, (_, i) => ({
    x: `${(i * 5.8 + Math.random() * 4).toFixed(1)}%`,
    delay: i * 0.6,
    duration: 7 + (i % 5),
  }));

  return (
    <div>
      <section className="relative min-h-[90vh] w-full bg-[#020617] flex items-center overflow-hidden px-6 lg:px-20 py-24">
        {/* ── Background Glows ── */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vh] bg-[radial-gradient(circle,rgba(76,29,149,0.07)_0%,transparent_60%)] pointer-events-none" />

        <motion.div
          animate={{ opacity: [0.1, 0.22, 0.1], scale: [1, 1.06, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-cyan-600/10 blur-[130px] rounded-full pointer-events-none"
        />

        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-blue-500/10 blur-[110px] rounded-full pointer-events-none" />

        {/* ── Ice Blue bottom glow ── */}
        <motion.div
          animate={{ opacity: [0.15, 0.35, 0.15], scaleX: [1, 1.1, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 100%, rgba(56,189,248,0.18) 0%, transparent 70%)",
          }}
        />

        {/* ── Frost SVG overlay ── */}
        <FrostOverlay />

        {/* ── Snowflakes ── */}
        {snowflakes.map((s, i) => (
          <Snowflake key={i} {...s} />
        ))}

        {/* ── Floating Ice Cubes ── */}
        {iceCubes.map((cube, i) => (
          <IceCube key={i} {...cube} />
        ))}

        {/* ── Particle shimmer overlay ── */}
        <div className="absolute inset-0 z-0 opacity-40 bg-[url('/particles.png')] bg-repeat bg-center pointer-events-none" />

        {/* ── Main Grid ── */}
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-cyan-400/10 blur-[80px] rounded-full pointer-events-none" />

            {/* Frosted badge */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-950/30 backdrop-blur-sm"
            >
              {/* mini ice cube icon */}
              <svg viewBox="0 0 16 16" width={14} height={14}>
                <polygon
                  points="2,6 8,6 8,14 2,14"
                  fill="rgba(125,211,252,0.7)"
                />
                <polygon
                  points="2,6 5,2 11,2 8,6"
                  fill="rgba(186,230,253,0.9)"
                />
                <polygon
                  points="8,6 11,2 11,10 8,14"
                  fill="rgba(56,189,248,0.5)"
                />
              </svg>
              <span className="text-cyan-300 text-xs font-medium tracking-widest uppercase">
                YOUR TOTAL REFRIGERATION SOLUTIONS
              </span>
            </motion.div>

            <h1 className="text-white text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="block text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-blue-200"
              >
                Advanced Ice &
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.7 }}
                className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400"
              >
                Refrigeration Solutions
              </motion.span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.9 }}
              className="mt-10 space-y-5 max-w-xl"
            >
              <p className="text-slate-100 text-2xl font-semibold leading-snug">
                Commercial Ice Systems Built for Performance
              </p>
              <p className="text-slate-400 text-lg md:text-xl leading-relaxed font-normal">
                High efficiency refrigeration, walk-in coolers, and industrial
                ice equipment for commercial use.
              </p>
            </motion.div>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.15 }}
              className="flex flex-wrap gap-5 mt-10"
            >
              <Link
                href="#products"
                className="relative group px-10 py-4 rounded-xl font-semibold text-lg overflow-hidden transition-all duration-300 backdrop-blur-md
                  bg-white/5 border border-white/10 text-white
                  hover:bg-white/10 hover:border-white/20
                  shadow-[0_4px_15px_rgba(255,255,255,0.03)]
                  hover:shadow-[0_8px_30px_rgba(255,255,255,0.1)]"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                [ Explore Products ]
              </Link>

              <Link
                href="/quote"
                className="relative overflow-hidden px-10 py-4 rounded-xl font-semibold text-lg backdrop-blur-lg
                  bg-cyan-950/20 border border-cyan-500/30 text-cyan-300
                  hover:bg-cyan-900/30 hover:border-cyan-400/50 hover:text-cyan-200
                  transition-all duration-300
                  shadow-[0_4px_20px_rgba(34,211,238,0.15)]
                  hover:shadow-[0_8px_40px_rgba(34,211,238,0.3)]"
              >
                {/* Frost shimmer */}
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  animate={{ backgroundPosition: ["200% 0%", "-200% 0%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(125,211,252,0.15) 50%, transparent 100%)",
                    backgroundSize: "200% 100%",
                  }}
                />
                [ Request Quote ]
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Image Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 }}
            className="relative flex justify-center lg:justify-end"
          >
            {/* Cryo ring pulse */}
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="absolute rounded-full border border-cyan-400/10 pointer-events-none"
                style={{ inset: `-${i * 28}px` }}
                animate={{ opacity: [0.4, 0, 0.4], scale: [1, 1.08, 1] }}
                transition={{
                  duration: 4 + i,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.8,
                }}
              />
            ))}

            {/* Gentle Float */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 w-full max-w-[550px]"
            >
              {/* Freeze crystals around image */}
              {[...Array(6)].map((_, i) => {
                const angle = (i / 6) * 360;
                const r = 54;
                const x = 50 + r * Math.cos((angle * Math.PI) / 180);
                const y = 50 + r * Math.sin((angle * Math.PI) / 180);
                return (
                  <motion.div
                    key={i}
                    className="absolute text-cyan-300/40 pointer-events-none select-none"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      fontSize: 10,
                      transform: "translate(-50%,-50%)",
                    }}
                    animate={{
                      opacity: [0.2, 0.8, 0.2],
                      scale: [0.8, 1.2, 0.8],
                    }}
                    transition={{
                      duration: 3 + i * 0.4,
                      repeat: Infinity,
                      delay: i * 0.5,
                      ease: "easeInOut",
                    }}
                  >
                    ❄
                  </motion.div>
                );
              })}

              <motion.div
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              >
                <Image
                  src="/images/bannerimage.png"
                  alt="ICEMANZ Commercial Ice Machine"
                  className="w-full h-auto"
                  width={500}
                  height={500}
                  priority
                />
              </motion.div>

              {/* Ground ice glow */}
              <motion.div
                animate={{ opacity: [0.15, 0.35, 0.15] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-10 -left-10 -right-10 h-1/2 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at bottom, rgba(56,189,248,0.2) 0%, transparent 70%)",
                  filter: "blur(16px)",
                }}
              />

              {/* Floating mini ice cubes near the machine */}
              <IceCube
                style={{ right: "-8%", top: "20%" }}
                size={20}
                delay={0.3}
                duration={7}
                rotate={25}
              />
              <IceCube
                style={{ left: "-5%", top: "35%" }}
                size={16}
                delay={2}
                duration={9}
                rotate={-20}
              />
              <IceCube
                style={{ right: "5%", top: "55%" }}
                size={14}
                delay={1}
                duration={8}
                rotate={30}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* ── Bottom Ice Ground Edge ── */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent pointer-events-none" />
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 left-0 right-0 h-px pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(56,189,248,0.6) 30%, rgba(125,211,252,0.9) 50%, rgba(56,189,248,0.6) 70%, transparent)",
          }}
        />
      </section>
    </div>
  );
}