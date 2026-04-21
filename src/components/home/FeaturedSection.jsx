// src/components/home/FeaturedSection.jsx
"use client";
import Image from "next/image";
import React from "react";

const features = [
  "Thoughtfully Designed Living Spaces for Modern Homes",
  "Premium Materials with Elegant Finishing",
  "Modern Interiors That Balance Style & Comfort",
  "Customized Designs Tailored to Your Lifestyle",
  "Expert Craftsmanship with Attention to Detail",
  "On-Time Delivery with Professional Execution",
];

function FeaturedSection() {
  return (
    <section className="lg:py-16">
      <div className="container">
        <div className="relative h-[750px] sm:h-[720px] lg:h-[650px] rounded-2xl overflow-hidden">
          {/* Background Image */}
          <Image
            src="/assets/images/home/featured.webp"
            alt="Interior"
            title="Interior"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />

          {/* Feature Cards */}
          <div className="absolute inset-x-0 py-8 lg:py-0 md:bottom-6 px-4 sm:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-6">
              {features.map((text, index) => (
                <div
                  key={index}
                  className="
                    bg-[#1D1C1CBF]/50
                    text-white
                    p-5 sm:p-6
                    rounded-2xl
                    backdrop-blur-sm
                    border border-white/10
                  "
                >
                  <p className="text-[18px]  leading-relaxed tracking-wide text-white/80">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedSection;
