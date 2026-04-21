//src/components/common/project-of-the-month/Hero.jsx
"use client";
import React from "react";

function Hero() {
  return (
    <section className="mt-20 lg:mt-0 md:mt-22">
      <div className="container">
        {/* video section */}
        <div className="relative rounded-[32px] overflow-hidden">
          <video
            className="w-full h-[430px] md:h-[580px] object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source
              src="/assets/videos/project-of-the-month.mp4"
              type="video/mp4"
            />
          </video>
        </div>
      </div>
    </section>
  );
}

export default Hero;