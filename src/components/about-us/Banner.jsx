// src/components/about-us/Banner.jsx
"use client";

import Image from "next/image";
import React from "react";

function Banner() {
  return (
    <section className="py-8 sm:py-10">
      <div className="container mx-auto">
        <div className="relative w-full h-[70vh] sm:h-[75vh] lg:h-[550px] overflow-hidden rounded-xl">
          {/* Background Image */}
          <Image
            src="/assets/images/about-us/banner.webp"
            alt="Interior Design"
            title="Interior Design"
            fill
            priority
            className="object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/30"></div>

          {/* Content */}
          <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6">
            <div className="text-center text-white max-w-5xl">
              <h3 className="text-[18px] sm:text-[22px] lg:text-[26px] font-semibold leading-snug">
                Looking for a professional interior fit-out contractor in Dubai?
                We bring your ideas to life with precision and expertise.
              </h3>

              <p className="mt-3 sm:mt-4 text-[14px] sm:text-[15px] lg:text-[16px] text-gray-200 leading-relaxed">
                At Westline Technical Services LLC, we specialize in delivering
                complete interior fit-out and technical solutions tailored to
                your vision. From concept planning to flawless execution, our
                team ensures quality craftsmanship, seamless coordination, and
                timely project delivery. Whether it’s residential, commercial,
                or custom interiors, we transform spaces with care, clarity, and
                confidence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banner;
