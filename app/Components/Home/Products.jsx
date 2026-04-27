import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Products() {
  const productCategories = [
    { id: 1, title: "Walk-In Coolers", image: "/images/Walk-InCoolers.png" },
    {
      id: 2,
      title: "Glassdoor Walk-in Cooler",
      image: "/images/bannerimage.png",
    },
    { id: 3, title: "Walk-in Freezer", image: "/images/bannerimage.png" },
  ];

  return (
    <section id="products" className="bg-[#020817] py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl font-semibold text-white tracking-tight">
            Our Products
          </h2>
          <div className="mt-4 w-20 h-1 rounded-full bg-blue shadow-[0_0_15px_rgba(59,130,246,0.6)]" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {productCategories.map((product) => (
            <div
              key={product.id}
              className="relative overflow-hidden group flex flex-col justify-between p-8 rounded-3xl bg-[#0b1021] border border-blue/20 
              shadow-[0_0_15px_rgba(59,130,246,0.15)] 
              transition-all duration-500 ease-out 
              hover:border-blue/50 hover:shadow-[0_0_40px_rgba(59,130,246,0.25)] 
              before:absolute before:bottom-[-40px] before:left-[-40px] before:w-[150px] before:h-[150px] 
              before:bg-blue/10 before:blur-[50px] before:rounded-full before:transition-all before:duration-500 
              group-hover:before:bg-blue/20 group-hover:before:w-[250px] group-hover:before:h-[250px]"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-square mb-8 flex items-center justify-center">
                <Image
                  src={product.image}
                  alt={product.title}
                  width={660}
                  height={600}
                  className="object-contain w-full h-full brightness-90 group-hover:brightness-110 transition-all duration-500"
                />
              </div>

              {/* Text Content */}
              <div className="space-y-4 relative z-10">
                <h3 className="text-white text-[26px] font-semibold leading-tight group-hover:text-blue-200 transition-colors duration-300">
                  {product.title}
                </h3>
                <Link
                  href={"/productDetails"}
                  className="flex items-center gap-2 text-slate-400 group-hover:text-blue transition-all duration-300 text-lg font-medium group-hover:translate-x-2"
                >
                  View Products
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
