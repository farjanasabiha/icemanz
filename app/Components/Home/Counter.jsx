import React from "react";
import { Wrench, Settings, Headphones, Globe } from "lucide-react";
export default function Counter() {
  const trustData = [
    {
      id: 1,
      value: "20+",
      label: "Years Experience",
      icon: <Wrench className="w-5 h-5 text-blue" />,
    },
    {
      id: 2,
      value: "500+",
      label: "Installations",
      icon: <Settings className="w-5 h-5 text-blue" />,
    },
    {
      id: 3,
      value: "24/7",
      label: "Service Support",
      icon: <Headphones className="w-5 h-5 text-blue" />,
    },
    {
      id: 4,
      value: "Global",
      label: "Distribution",
      icon: <Globe className="w-5 h-5 text-blue" />,
    },
  ];
  return (
    <div>
      {" "}
      <section className="bg-[#020817] py-16 px-6 font-sans">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl sm:text-5xl font-semibold text-white tracking-tight">
              Company Trust Section
            </h2>
            <div className="mt-4 w-20 h-1 rounded-full bg-blue shadow-[0_0_15px_rgba(59,130,246,0.6)]" />
          </div>

          {/* Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {trustData.map((item) => (
              <div
                key={item.id}
                className="relative group overflow-hidden cursor-pointer rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg p-6 transition-all duration-300 hover:border-blue/50"
              >
                {/* The Blue Glow Effect */}
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue/30 blur-[50px] rounded-full group-hover:bg-blue/50 hover:blur-[80px] transition-colors" />

                <div className="relative z-10 flex flex-col h-full justify-between">
                  {/* Icon Header */}
                  <div className="flex justify-end">
                    <div className="bg-blue-900/40 p-2 rounded-lg border border-blue/20 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                      {item.icon}
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="mt-4">
                    <h3 className="text-white text-3xl font-bold tracking-tight">
                      {item.value}
                    </h3>
                    <p className="text-slate-400 text-sm mt-1 font-medium uppercase tracking-wide">
                      {item.label}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
