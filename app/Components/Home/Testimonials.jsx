"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";

const testimonials = [
  {
    id: 1,
    text: "The custom features provided to our community are incredible. Highly recommend!Fast shipping and perfect build quality for our walk-in freezer.",
    author: "Food Distribution Company",
    rating: 5,
  },
  {
    id: 2,
    text: "Excellent service and top-notch cooling solutions. They really understand our needs.Fast shipping and perfect build quality for our walk-in freezer.",
    author: "Restaurant Chain",
    rating: 5,
  },
  {
    id: 3,
    text: "Professional installation and great support. Our systems have never been better.Fast shipping and perfect build quality for our walk-in freezer.",
    author: "Cold Storage Logistics",
    rating: 5,
  },
  {
    id: 4,
    text: "Fast shipping and perfect build quality for our walk-in freezer.Fast shipping and perfect build quality for our walk-in freezer.",
    author: "Grocery Market",
    rating: 5,
  },
  ,
  {
    id: 5,
    text: "Fast shipping and perfect build quality for our walk-in freezer.Fast shipping and perfect build quality for our walk-in freezer.",
    author: "Grocery Market",
    rating: 5,
  },
  ,
  {
    id: 6,
    text: "Excellent service and top-notch cooling solutions. They really understand our needs.Fast shipping and perfect build quality for our walk-in freezer.",
    author: "Restaurant Chain",
    rating: 5,
  },
];

export default function TestimonialSlider() {
  return (
    <section className="bg-[#020617] py-20 w-full">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="flex justify-between items-center mb-12">
          <div className="mb-16">
            <h2 className="text-4xl sm:text-5xl font-semibold text-white tracking-tight">
              Testimonials
            </h2>
            <div className="mt-4 w-20 h-1 rounded-full bg-blue shadow-[0_0_15px_rgba(59,130,246,0.6)]" />
          </div>

          <div className="flex gap-4">
            <button className="custom-prev w-12 h-12 flex items-center justify-center rounded-full bg-blue text-white cursor-pointer">
              ←
            </button>

            <button className="custom-next w-12 h-12 flex items-center justify-center rounded-full bg-blue text-white cursor-pointer">
              →
            </button>
          </div>
        </div>

        <Swiper
          modules={[Navigation, Autoplay]}
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          loop={true}
          centeredSlides={true}
          slidesPerView={1.5}
          spaceBetween={10}
          speed={800}
          className="py-10"
        >
          {testimonials.map((t) => (
            <SwiperSlide
              key={t.id}
              className="
              transition-all duration-500
              scale-75 
              opacity-100
              [&.swiper-slide-active]:scale-100
              [&.swiper-slide-active]:opacity-100
              "
            >
              <div className="border border-blue/20 bg-[#0b1021]/60 backdrop-blur-xl p-10 rounded-3xl text-center h-full">
                {/* Stars */}
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-3xl">
                      ★
                    </span>
                  ))}
                </div>

                <p className="text-slate-300 italic mb-8 leading-relaxed">
                  {t.text}
                </p>

                <h4 className="text-white font-bold uppercase text-sm tracking-widest">
                  {t.author}
                </h4>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
