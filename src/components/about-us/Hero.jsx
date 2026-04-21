//src/components/about-us/Hero.jsx
"use client";
import Image from "next/image";
import React from "react";

function Hero() {
  return (
    <section className="lg:mt-6 mt-20">
      <div className="container relative">
        {/* text */}
        <div className=" text-[38px] md:text-[60px] lg:text-[136px] leading-[1] font-[400] tracking-wide">
            <h1 className="absolute lg:top-[20px] md:top-[20px] top-[23px] lg:left-[150px] md:left-[160px] left-[80px]">ABOUT</h1>
            <h2 className="absolute lg:top-[230px] md:top-[150px] top-[120px] lg:left-[90px] md:left-[50px] left-[30px]">US</h2>
        </div>
        {/* right side image */}
        <div className="relative lg:h-[580px]  md:h-[400px] h-[280px] w-full ">
          <Image
            src="/assets/images/about-us/hero.webp" // replace with your image path
            alt="About Us"
            title="About Us"
            fill
            className="lg:object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
