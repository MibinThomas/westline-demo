//src/components/home/Hero.jsx
"use client";
import React, { useEffect, useState } from "react";
import { HiOutlineSparkles } from "react-icons/hi2";
import { useRef } from "react";
import gsap from "gsap";
import { useRouter } from "next/navigation";

function Hero() {
  const [showPopup, setShowPopup] = useState(false);
  const titleRef = useRef(null);
  const cardRef = useRef(null);

  const router = useRouter();
  const handleNavigate = () => {
    router.push("/services");
  };

  const handleProjectNavigate = () => {
    router.push("/project-of-the-month");
  };

  // Auto open popup after 1 second
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    gsap.fromTo(
      titleRef.current,
      {
        opacity: 0,
        y: 190,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
      },
    );

    gsap.fromTo(
      cardRef.current,
      {
        opacity: 0,
        x: -80,
      },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        delay: 0.3,
        ease: "power3.out",
      },
    );
  }, []);

  return (
    <section className="mb-10 mt-20 lg:mt-0">
      <div className="container">
        <div className="relative rounded-[32px] overflow-hidden">
          {/* Background Video */}
          <video
            className="w-full h-[560px]  md:h-[580px] object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/assets/videos/hero.mp4" type="video/mp4" />
          </video>

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent" />

          {/* Main Content */}
          <div className="absolute inset-0 flex lg:items-center mt-10 lg:mt-0">
            <div className="pl-4 sm:pl-8 md:pl-14 w-full text-white">
              {/* Title */}
              <div ref={titleRef} className="flex items-start gap-3 sm:gap-4">
                <span className="text-5xl sm:text-7xl md:text-8xl leading-none">
                  ✽
                </span>

                <h1 className="text-3xl sm:text-4xl md:text-6xl font-light leading-tight">
                  Crafting Timeless <br />
                  <span className="font-medium">Interiors</span>
                </h1>
              </div>

              {/* Glass Card */}
              <div
                ref={cardRef}
                className="
        mt-6 md:mt-20
        w-[92%] sm:w-auto
        mx-auto sm:mx-0
        max-w-[320px] lg:max-w-[340px]
        rounded-3xl
        bg-white/15
        backdrop-blur-md
        border border-white/20
        px-5 sm:px-6
        py-5 sm:py-6
        shadow-xl
      "
              >
                <p className="text-[14px] md:text-base text-white/90 leading-relaxed">
                  We design and build thoughtfully crafted interior spaces that
                  balance aesthetics, functionality, and quality. From concept
                  to completion, every detail is executed with precision and
                  purpose.
                </p>

                <button
                  onClick={handleNavigate}
                  className="mt-4 sm:mt-5 w-full sm:w-auto bg-secondary px-5 sm:px-6 py-3 rounded-[10px] text-xs sm:text-sm font-medium"
                >
                  View More
                </button>
              </div>
            </div>
          </div>

          {/* Floating Popup Button */}
          <button
            onClick={() => setShowPopup(true)}
            className="
              absolute
              bottom-4 sm:bottom-6
              right-4 sm:right-6
              z-40
              flex
              items-center
              gap-2
              bg-secondary
              text-white
              px-3 sm:px-4
              py-3
              rounded-full
              shadow-lg
              hover:scale-105
              transition
            "
          >
            <HiOutlineSparkles size={18} />
          </button>

          {/* Popup Card */}
          {showPopup && (
            <div
              className="
                fixed sm:absolute
                bottom-50 lg:bottom-60
                left-[220px] lg:left-[800px]
                right-auto sm:right-6
                lg:-translate-x-1/2 -translate-x-[190px]
                z-50
                w-[90%] sm:w-auto
                max-w-[320px]
                rounded-3xl
                bg-white/20
                backdrop-blur-lg
                border border-white/30
                p-5 sm:p-6
                shadow-2xl
                text-white
                animate-slideUp
              "
            >
              {/* Close Button */}
              <button
                onClick={() => setShowPopup(false)}
                className="absolute top-3 right-3 text-white/70 hover:text-white"
              >
                ✕
              </button>

              <h4 className="text-sm font-medium mb-2">Project of the Month</h4>

              <p className="text-xs text-white/85 leading-relaxed">
                {` This month's featured project reflects our approach to
                thoughtful interior fit-out, where design clarity meets
                functional excellence. Every element was carefully planned to
                enhance flow, comfort, and visual harmony.`}
              </p>

              <button
                onClick={handleProjectNavigate}
                className="mt-4 w-full sm:w-auto bg-secondary px-4 py-3 rounded-lg text-xs font-medium"
              >
                View Project
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Hero;
