"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowUpRight, Search } from "lucide-react";

const posts = [
  {
    id: 1,
    title: "The Future of Commercial Cooling: Efficiency and Innovation",
    excerpt:
      "Discover how modular cooling systems are revolutionizing the food distribution industry with rapid deployment...",
    category: "Technology",
    date: "March 12, 2026",
    readTime: "5 min read",
    image: "/images/glassDoor.jpg",
  },
  {
    id: 2,
    title: "Maintaining Your Walk-in Freezer: A Complete Guide",
    excerpt:
      "Prevent downtime and energy waste with these essential maintenance tips for your ICEMANZ quick-ship units...",
    category: "Maintenance",
    date: "March 08, 2026",
    readTime: "8 min read",
    image: "/images/walkInColler.jpg",
  },
  {
    id: 3,
    title: "Why Modular Panels are Better for Small Businesses",
    excerpt:
      "Cam-lock assembly isn't just fast—it's a game changer for growing businesses that need flexible layouts...",
    category: "Business",
    date: "March 01, 2026",
    readTime: "4 min read",
    image: "/images/glassDoor.jpg",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#020617] text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* ── HEADER SECTION ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <h1 className="text-5xl font-black italic tracking-tighter mb-4">
              ICEMANZ <span className="text-blue">INSIGHTS</span>
            </h1>
            <p className="text-slate-400 max-w-md text-lg">
              Industry news, maintenance tips, and the latest in cooling
              technology.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              size={18}
            />
            <input
              type="text"
              placeholder="Search articles..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 outline-none focus:border-blue transition-all"
            />
          </div>
        </div>

        {/* ── FEATURED POST (Deep Glass Hero) ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative rounded-[2.5rem] cursor-pointer overflow-hidden border border-blue/20 bg-[#0b1021]/60 backdrop-blur-2xl p-8 md:p-12 mb-16 group"
        >
          {/* Glow Background */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue/10 blur-[120px] rounded-full" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative rounded-3xl overflow-hidden aspect-video border border-white/10 shadow-2xl">
              <Image
                src="/images/unnamed.png"
                alt="unnamed"
                fill
                className="object-cover"
                sizes="(max-width:768px) 100vw, 50vw"
                priority
              />
            </div>

            {/* Content */}
            <div className="space-y-6">
              <span className="inline-block px-4 py-1.5 rounded-full bg-blue/20 border border-blue/40 text-blue text-xs font-black uppercase tracking-widest">
                Featured Article
              </span>

              <h2 className="text-3xl md:text-4xl font-bold leading-tight group-hover:text-blue transition-colors">
                How Fast-Ship Cold Storage is Solving Supply Chain Gaps
              </h2>

              <p className="text-slate-400 text-lg leading-relaxed">
                In a world of delays, modular walk-in coolers that ship within
                48 hours are becoming the backbone of local food distribution
                networks.
              </p>

              <div className="flex items-center gap-6 text-slate-500 text-sm">
                <span className="flex items-center gap-2">
                  <Calendar size={14} /> March 14, 2026
                </span>
                <span className="flex items-center gap-2">
                  <Clock size={14} /> 12 min read
                </span>
              </div>

              <button className="flex items-center gap-2 text-white font-bold pt-2 group/btn">
                READ ARTICLE
                <ArrowUpRight className="text-blue transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* ── ARTICLE GRID ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <motion.article
              key={post.id}
              whileHover={{ y: -10 }}
              className="bg-[#0b1021]/40 border border-white/5 rounded-[2rem] overflow-hidden flex flex-col group hover:border-blue/30 transition-all shadow-xl"
            >
              <div className="aspect-[16/10] bg-slate-800 relative">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-md rounded-lg text-[10px] font-bold text-blue border border-white/10 uppercase tracking-widest">
                  {post.category}
                </div>
              </div>

              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center gap-4 text-[10px] text-slate-500 uppercase tracking-widest mb-4 font-bold">
                  <span>{post.date}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-700" />
                  <span>{post.readTime}</span>
                </div>
                <h3 className="text-xl font-bold mb-4 leading-snug group-hover:text-blue transition-colors">
                  {post.title}
                </h3>
                <p className="text-slate-400 text-sm line-clamp-3 mb-8 leading-relaxed">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.id}`}
                  className="mt-auto inline-flex items-center gap-2 text-xs font-black text-white group-hover:text-blue transition-colors uppercase tracking-widest"
                >
                  Read Full Story <ArrowUpRight size={14} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* ── NEWSLETTER (Deep Glass) ── */}
        <div className="mt-24 bg-gradient-to-r from-blue/20 to-transparent border border-blue/20 rounded-[3rem] p-12 text-center relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl font-black italic mb-4">STAY COOLED IN</h2>
            <p className="text-slate-400 mb-8">
              Get the latest ICEMANZ product updates and industry insights
              delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-grow bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue transition-all"
              />
              <button className="bg-blue hover:bg-blue text-white font-bold px-10 py-4 rounded-2xl transition-all shadow-[0_10px_20px_rgba(37,99,235,0.3)]">
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
