//src/components/services/Hero.jsx
"use client";
import Image from "next/image";
import React from "react";

function Hero() {
  return (
    <section className="mt-20 lg:mt-0">
      <div className="container">
        <div className="relative w-full lg:h-[80vh] h-[55vh] ">
          <Image
            src="/assets/images/services/hero.webp"
            alt="Hero Image"
            title="Hero Image"
            fill
            priority
            className="object-cover rounded-3xl"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
