// src/components/home/Achievements.jsx
"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";

const DATA = [
  {
    image: "/assets/images/home/certificate1.png",
    title: "Trade License Certificate (Dubai Economy & Tourism)",
    desc1:
      " Licensed by Dubai Economy & Tourism to deliver professional interior fit-out services across residential, retail, and commercial projects in Dubai.",
  },
  {
    image: "/assets/images/home/certificate2.png",
    title: "",
    desc1:
      " This certification reflects our legal compliance, approved trade activities, and commitment to delivering reliable, government-approved fit-out solutions.",
  },
  {
    image: "/assets/images/home/certificate3.png",
    title: "VAT Registration Certificate (UAE FTA)",
    desc1:
      " Registered with the UAE Federal Tax Authority, ensuring transparent billing, legal compliance, and trusted business operations across all fit-out projects.Our VAT registration confirms credibility, financial accountability, and compliance with UAE regulations for professional interior fit-out services.",
  },
  {
    image: "/assets/images/home/certificate4.png",
    title: "",
    desc1:
      " Certified to meet UAE regulatory standards, ensuring quality execution, safe site practices, and professional project delivery for every fit-out service.Each certification strengthens our commitment to excellence, compliance, and client trust across residential and commercial interior fit-out projects.",
  },
];
export default function Achievements() {
  const [activeIndex, setActiveIndex] = useState(0);

  const imageRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      imageRef.current,
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" },
    ).fromTo(
      contentRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
      "-=0.3",
    );

    return () => tl.kill();
  }, [activeIndex]);

  return (
    <section className="w-full flex justify-center lg:py-10 px-4">
      <div className="relative max-w-7xl w-full rounded-[42px] lg:p-[6px]">
        {/* Heading */}
        <h2 className="text-center text-[18px] lg:text-[32px] lg:mb-10 mb-5">
          CERTIFICATIONS & AWARDS
        </h2>

        {/* Main Container */}
        <div className="relative w-full min-h-[420px] lg:min-h-[520px] ">
          {/* FRAME SVG */}
          <Image
            src="/assets/images/home/award-frame.svg"
            alt="Award Frame"
            fill
            className="object-contain lg:block hidden"
            priority
          />

          {/* FRAME CONTENT */}
          <div className="relative z-10 flex flex-col lg:flex-row gap-6 p-5 lg:p-10 h-full">
            {/* LEFT IMAGE WITH SCROLL */}
            <div className="w-full lg:w-[55%] p-1 lg:p-3">
              <div
                ref={imageRef}
                className="
          h-[300px]
          md:h-[440px]
          lg:h-[380px]
          overflow-y-auto
          rounded-[24px]
         cursor-grab
         border lg:border-none
       
        "
              >
                <div className="lg:min-h-[650px]">
                  <Image
                    src={DATA[activeIndex].image}
                    alt={DATA[activeIndex].title}
                    title={DATA[activeIndex].title}
                    width={1200}
                    height={1600}
                    className="w-full object-cover rounded-[24px] mt-20"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* RIGHT CONTENT */}
            <div
              ref={contentRef}
              className="w-full lg:w-[45%]  lg:text-white flex flex-col justify-end lg:py-10"
            >
              <h2 className="text-xl md:text-3xl lg:text-4xl font-semibold mb-4">
                {DATA[activeIndex].title}
              </h2>

              <p className="text-sm lg:text-[16px] md:text-[18px] lg:text-white leading-relaxed">
                {DATA[activeIndex].desc1}
              </p>
            </div>
          </div>

          {/* THUMBNAILS */}
          <div className="absolute top-4 right-4 lg:top-[-26px] lg:right-[8px] bg-white rounded-[24px] px-4 py-4 lg:px-20 lg:py-7 z-20">
            <div className="flex items-center">
              {DATA.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`relative w-12 h-12 lg:w-24 lg:h-24 rounded-full overflow-hidden border-2 -ml-2 lg:-ml-3 transition ${
                    activeIndex === index
                      ? "border-[#8A00B3] scale-105"
                      : "border-black"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt="Preview"
                    title="Preview"
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
