"use client";

import Image from "next/image";
import banner from "../../../public/lib/banner.jpg";

export default function Hero() {
  return (
    <section className="relative w-full h-[90vh] min-h-162.5 overflow-hidden">
      <Image
        src={banner}
        alt="Hero Banner"
        fill
        priority
        className="object-cover scale-105"
      />

      <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/40 to-transparent" />

      <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />

      <div className="relative z-10 h-full flex items-center px-6 md:px-16 lg:px-24">
        <div className="max-w-xl text-white space-y-6">
          <p className="text-xs tracking-[6px] uppercase text-white/70">
            New Collection
          </p>

          <h1 className="text-4xl md:text-6xl leading-[1.1] font-semibold tracking-tight">
            Timeless <br />
            <span className="text-[#e7cfc2]">Ethnic Wear</span>
          </h1>

          <p className="text-sm md:text-base text-white/70 leading-relaxed max-w-md">
            Discover handcrafted styles designed to bring elegance and comfort
            to your everyday wardrobe.
          </p>

          <div className="flex items-center gap-6 pt-4">
            <button className="bg-white text-black px-8 py-3 rounded-full text-sm tracking-wide font-medium transition-all duration-300 hover:bg-[#f1eae4] hover:scale-[1.04] shadow-xl">
              Explore Collection
            </button>

            <div className="bg-white/10 backdrop-blur-md px-5 py-2 rounded-full text-sm border border-white/20">
              <span className="text-lg font-semibold text-white mr-1">40%</span>
              <span className="text-xs text-white/80">OFF</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex items-center gap-6 bg-white/90 backdrop-blur-md px-8 py-4 rounded-full shadow-2xl">
        <div className="text-center">
          <p className="text-xs text-gray-500">Premium Fabric</p>
          <p className="text-sm font-semibold">100% Cotton</p>
        </div>

        <div className="w-px h-8 bg-gray-300" />

        <div className="text-center">
          <p className="text-xs text-gray-500">Design</p>
          <p className="text-sm font-semibold">Modern Ethnic</p>
        </div>

        <div className="w-px h-8 bg-gray-300" />

        <div className="text-center">
          <p className="text-xs text-gray-500">Comfort</p>
          <p className="text-sm font-semibold">All Day Wear</p>
        </div>
      </div>
    </section>
  );
}
