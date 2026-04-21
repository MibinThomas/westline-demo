// src/components/home/Portfolio.jsx
"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Portfolio() {
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);
  const textRef = useRef(null);
  const buttonRef = useRef(null);
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/company-portfolio.pdf"; // public folder path
    link.download = "Company-Portfolio.pdf"; // download name
    link.click();
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { x: -80, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 80%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        buttonRef.current,
        { x: 80, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.1,
          delay: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: buttonRef.current,
            start: "top 85%",
            once: true,
          },
        },
      );
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const items = track.children[0];
    const itemsWidth = items.offsetWidth;

    // duplicate content once (JS side – no layout gap)
    track.appendChild(items.cloneNode(true));

    gsap.fromTo(
      track,
      { x: 0 },
      {
        x: -itemsWidth,
        duration: 30, // ⏱ speed
        ease: "linear",
        repeat: -1,
      },
    );
  }, []);

  return (
    <section className="w-full lg:py-16 py-16 lg:px-4 overflow-hidden">
      <div className="container">
        {/* ========= MARQUEE ========= */}
        <div ref={wrapperRef} className="lg:mb-20 mb-10 overflow-hidden">
          <div ref={trackRef} className="flex w-max">
            {/* SINGLE SOURCE (JS duplicates this) */}
            <div
              className="flex items-center whitespace-nowrap
              text-[28px] sm:text-[34px] lg:text-[40px]
              font-[600] text-[#8A00B3]"
            >
              <span className="mr-16">Residential Interiors.</span>
              <span className="mr-16">Interior Fit-Out.</span>
              <span className="mr-16">Joinery & Custom Furniture.</span>
              <span className="mr-16">False Ceiling & Partition Works.</span>
              <span className="mr-16">
                Electrical, Lighting & MEP Coordination.
              </span>
              <span className="mr-16">Flooring, Wall Finishes & Painting.</span>

              <span className="mr-16">Glass, Metal & Gypsum Works.</span>
              <span className="mr-16">Renovation & Refurbishment Works.</span>
              <span className="mr-16">Vastu & Feng Shui Works.</span>
            </div>
          </div>
        </div>

        {/* ========= GRID CONTENT ========= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-2 gap-6 relative">
          <div className="lg:row-span-2 flex flex-col justify-between">
            <div ref={textRef}>
              <h2 className="text-[24px] lg:text-[38px] lg:font-semibold mb-3 tracking-wide text-center lg:text-left">
                Our Portfolio <br className="hidden lg:block" />
              </h2>

              <p className="text-gray-600 text-[16px] leading-relaxed text-center lg:text-left">
                A curated selection of residential and commercial projects
                delivered with precision, quality, and attention to detail. Each
                project reflects our commitment to thoughtful design
              </p>
            </div>

            <div className="relative mt-6 h-80 lg:h-[460px] rounded-3xl overflow-hidden">
              <Image
                src="/assets/images/home/project1.webp"
                alt="Interior"
                title="Interior"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="relative h-64 lg:h-80 rounded-3xl overflow-hidden">
            <Image
              src="/assets/images/home/project2.webp"
              alt="Interior"
              title="Interior"
              fill
              className="object-cover"
            />
          </div>

          <div className="lg:row-span-2 relative h-[260px] lg:h-[569px] rounded-3xl overflow-hidden">
            <Image
              src="/assets/images/home/project3.webp"
              alt="Interior"
              title="Interior"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative h-80 rounded-3xl overflow-hidden">
            <Image
              src="/assets/images/home/project4.webp"
              alt="Interior"
              title="Interior"
              fill
              className="object-cover"
            />
          </div>
          <button
            ref={buttonRef}
            onClick={handleDownload}
            className="absolute bottom-[-60px] lg:h-[80px] lg:w-[410px]
  lg:right-1 right-16 md:right-50 lg:bottom-[3px]
  lg:rounded-[24px] rounded-[16px]
  bg-white text-[#8A00B3]
  border-2 border-[#8A00B3]
  px-5 py-2 text-sm font-medium
  hover:bg-[#8A00B3] hover:text-white transition"
          >
            Download Company Portfolio
          </button>
        </div>
      </div>
    </section>
  );
}
