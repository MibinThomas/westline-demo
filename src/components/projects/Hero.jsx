"use client";
import Image from "next/image";
import React from "react";
import { MoveRight } from "lucide-react";

function Hero() {
  return (
    <section className="mt-20 lg:mt-5">
      <div className="container">
        <div className="relative w-full h-[320px] lg:h-[600px] overflow-hidden rounded-[2.5rem] shadow-2xl">
          {/* Background Image */}
          <Image
            src="/assets/Projects/Interior Fitout/01.jpg"
            alt="Westline Project Portfolio"
            title="Westline Project Portfolio"
            fill
            priority
            className="object-cover transition-transform duration-10000 hover:scale-110"
          />

          {/* New Modern Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

          {/* Content */}
          <div className="absolute bottom-8 left-8 right-8 lg:bottom-12 lg:left-12 max-w-2xl text-white z-10">
            <div className="flex items-center gap-3 mb-4 animate-slideUp">
              <span className="w-12 h-[1px] bg-[#8A00B3]"></span>
              <span className="text-[10px] lg:text-[12px] uppercase tracking-[0.3em] font-secondary font-bold text-[#8A00B3]">Our Portfolio</span>
            </div>
            <h1 className="text-4xl lg:text-7xl font-bold font-primary leading-[1.1] tracking-tight mb-4 animate-slideUp [animation-delay:0.2s]">
              Crafting <span className="text-white/50">Exceptional</span> <br /> Spaces
            </h1>
            <p className="text-sm lg:text-lg text-gray-300 font-secondary max-w-lg leading-relaxed animate-slideUp [animation-delay:0.4s]">
              A showcase of thoughtfully designed and expertly executed interior
              fit-out projects across residential, commercial, and hospitality
              environments.
            </p>
          </div>
          
          {/* Bottom Right Floating Badge */}
          <div className="absolute bottom-12 right-12 hidden lg:flex items-center gap-4 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl animate-pulse">
            <div className="text-right">
              <p className="text-[10px] uppercase tracking-widest text-[#8A00B3] font-bold">Latest Milestone</p>
              <p className="text-white text-sm font-medium">Flagship Interior Fitout</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-[#8A00B3] flex items-center justify-center text-white">
              <MoveRight size={20} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
