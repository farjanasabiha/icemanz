"use client";
import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, MessageSquare, Send, Clock } from "lucide-react";

export default function contact() {
  return (
    <div className="min-h-screen bg-[#020617] text-white py-20 px-6 relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue/5 blur-[150px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue/5 blur-[150px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* ── HEADER ── */}
        <div className="mb-16">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl font-black italic tracking-tighter mb-4"
          >
            GET IN <span className="text-blue">TOUCH</span>
          </motion.h1>
          <p className="text-slate-400 max-w-xl text-lg leading-relaxed">
            Have a project in mind or need technical support for your cooling
            systems? Our engineers are ready to help you scale your cold
            storage.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* ── LEFT: CONTACT FORM (Deep Glass) ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-7 bg-[#0b1021]/60 backdrop-blur-2xl border border-white/10 p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-blue/50 to-transparent" />

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[15px] uppercase tracking-[0.2em] text-blue font-semibold ml-1 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue transition-all placeholder:text-slate-700"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[15px] uppercase tracking-[0.2em] text-blue font-semibold ml-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="john@company.com"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue transition-all placeholder:text-slate-700"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[15px] uppercase tracking-[0.2em] text-blue font-semibold ml-1">
                  Subject
                </label>
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue transition-all text-slate-400">
                  <option className="bg-[#020617]">General Inquiry</option>
                  <option className="bg-[#020617]">Technical Support</option>
                  <option className="bg-[#020617]">Sales & Quotes</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[15px] uppercase tracking-[0.2em] text-blue font-semibold ml-1">
                  Message
                </label>
                <textarea
                  rows={5}
                  placeholder="How can we help you?"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue transition-all placeholder:text-slate-700 resize-none"
                ></textarea>
              </div>

              <button className="w-full py-5 bg-blue hover:bg-blue text-white font-black rounded-2xl shadow-[0_10px_30px_rgba(37,99,235,0.4)] transition-all uppercase tracking-widest flex items-center justify-center gap-3 group">
                Send Message
                <Send
                  size={18}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </button>
            </form>
          </motion.div>

          {/* ── RIGHT: CONTACT INFO ── */}
          <div className="lg:col-span-5 space-y-6">
            {/* Contact Method Cards */}
            {[
              {
                icon: <Mail className="text-blue" />,
                title: "Email Us",
                detail: "support@icemanz.com",
                sub: "24/7 online support",
              },
              {
                icon: <Phone className="text-blue" />,
                title: "Call Us",
                detail: "+1 (800) ICE-MANZ",
                sub: "Mon-Fri, 9am - 6pm EST",
              },
              {
                icon: <MapPin className="text-blue" />,
                title: "Headquarters",
                detail: "123 Cooling Way, Tech City",
                sub: "Industrial District, USA",
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ x: 10 }}
                className="bg-white/5 border border-white/10 p-6 rounded-[2rem] flex items-center gap-6 group hover:bg-blue/5 transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#0b1021] border border-blue/20 flex items-center justify-center shadow-lg group-hover:border-blue/50 transition-all">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">
                    {item.title}
                  </h4>
                  <p className="text-lg font-bold text-white">{item.detail}</p>
                  <p className="text-xs text-slate-500">{item.sub}</p>
                </div>
              </motion.div>
            ))}

            {/* Availability Badge */}
            <div className="bg-gradient-to-br from-blue/20 to-transparent border border-blue/20 rounded-[2rem] p-8 mt-8">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="text-blue" size={20} />
                <h3 className="font-bold tracking-tight">
                  Rapid Response Time
                </h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                We typically respond to all technical and sales inquiries within{" "}
                <span className="text-blue font-bold">2-4 business hours</span>.
                For emergencies, please use our priority phone line.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
