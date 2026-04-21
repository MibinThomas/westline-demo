// src/components/about-us/Overview.jsx
"use client";

import Image from "next/image";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";

function Overview() {
  const trackRef = useRef(null);

  // AUTO SCROLL TEXT (MARQUEE)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const items = track.children[0];
    const itemsWidth = items.offsetWidth;

    // duplicate once for seamless loop
    track.appendChild(items.cloneNode(true));

    gsap.fromTo(
      track,
      { x: 0 },
      {
        x: -itemsWidth,
        duration: 14, // speed control
        ease: "linear",
        repeat: -1,
      },
    );
  }, []);

  return (
    <section className="py-16 lg:py-20 overflow-hidden ">
      <div className="container mx-auto relative ">
        {/* ========= AUTO SCROLL TEXT ========= */}
        <div className="lg:mb-14 mb-7 overflow-hidden lg:absolute lg:bottom-[-30px] ">
          <div ref={trackRef} className="flex w-max">
            <div
              className="flex items-center whitespace-nowrap
              text-[26px] sm:text-[32px] lg:text-[38px]
              font-semibold lg:text-[#D9D9D9] text-black/50 "
            >
              <span className="mr-16">Residential Interiors.</span>
              <span className="mr-16">Interior Fit-Out.</span>
              <span className="mr-16">Joinery & Custom Furniture.</span>
              <span className="mr-16">False Ceiling & Partition Works.</span>
            </div>
          </div>
        </div>

        {/* ========= OVERVIEW CONTENT ========= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-[22px] text-center lg:text-left lg:text-4xl font-semibold text-gray-900 lg:leading-[50px]">
              About Westline <br /> Technical Services
            </h2>

            <p className="mt-5 text-gray-600 leading-relaxed text-base md:text-lg text-center lg:text-left lg:max-w-xl">
              Westline Technical Services LLC is a UAE-based interior fit-out
              and technical services company delivering comprehensive solutions
              for residential, commercial, and hospitality projects. We
              specialize in end-to-end interior works covering fit-out
              execution, civil works, MEP services, joinery, furniture
              manufacturing, and landscaping. Our integrated approach ensures
              seamless coordination, consistent quality, and timely project
              delivery across every stage.
            </p>
          </div>

          {/* Right Image */}
          <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[520px] rounded-xl overflow-hidden">
            <Image
              src="/assets/images/about-us/overview.webp"
              alt="Interior Design Overview"
              title="Interior Design Overview"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Overview;
