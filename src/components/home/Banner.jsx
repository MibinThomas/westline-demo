//src/components/home/Banner.jsx
"use client";
import Image from "next/image";
import React from "react";

function Banner() {
  return (
    <section className="py-10 lg:py-0 lg:mb-10">
      <div className="container">
        <div className="relative h-[420px] lg:h-[520px] rounded-3xl  overflow-hidden">
          <Image
            src="/assets/images/home/banner.webp"
            alt="City"
            title="City"
            fill
            className="object-cover "
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40" />

          {/* Text */}
          <div className="absolute inset-0 flex items-center justify-center text-center px-4 ">
            <div className="text-white max-w-2xl">
              <h2 className="text-[26px] lg:text-[40px] font-medium mb-4">
                Let’s Build Something Exceptional
              </h2>
              <p className="opacity-80 leading-relaxed">
                We transform ideas into well-crafted spaces through thoughtful
                design, quality materials, and precise execution. Every project
                is handled with care and commitment. From concept to completion,
                our team works closely with clients to ensure transparency,
                precision, and timely delivery. Every detail is thoughtfully
                managed to achieve results that are functional, refined, and
                built to last.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banner;
