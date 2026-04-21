// src/components/home/OverviewSection.jsx
"use client";
import Image from "next/image";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function OverviewSection() {
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    if (!textRef.current || !imageRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: textRef.current,
        start: "top 80%", // animation starts when text enters viewport
      },
    });

    tl.fromTo(
      textRef.current,
      { opacity: 0, x: -50 },
      { opacity: 1, x: 0, duration: 1, ease: "power3.out" },
    );

    tl.fromTo(
      imageRef.current,
      { opacity: 0, x: 50 },
      { opacity: 1, x: 0, duration: 1, ease: "power3.out" },
      "-=0.7", // overlap the animations slightly
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section className="py-10 md:mt-10 lg:mt-0">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Text */}
          <div ref={textRef}>
            <h2 className="text-[28px] lg:text-[36px] font-medium mb-4 text-center lg:text-left">
              Expert Craftsmanship
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4 text-center lg:text-left">
              Our strength lies in precise execution and attention to detail at
              every stage of the project. From structural works to final
              finishes, quality is carefully monitored on site.
            </p>
            <p className="text-gray-600 leading-relaxed text-center lg:text-left">
              Our experienced team works closely with designers, engineers, and
              clients to ensure every element is delivered as planned.
              Materials, timelines, and workmanship are managed with care to
              achieve consistent, reliable results.
            </p>
          </div>

          {/* Image */}
          <div
            ref={imageRef}
            className="relative h-[280px] lg:h-[410px] md:h-[410px] rounded-2xl overflow-hidden"
          >
            <Image
              src="/assets/images/home/overview.webp"
              alt="Intro"
              title="Intro"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default OverviewSection;
