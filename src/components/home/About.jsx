"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRouter } from "next/navigation";

/* GSAP plugin register */
gsap.registerPlugin(ScrollTrigger);

function About() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const headingRef = useRef(null);
  const textRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%", // section screen-il ethumbol
          toggleActions: "play none none none",
        },
      });

      tl.fromTo(
        videoRef.current,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
        },
      )
        .fromTo(
          headingRef.current,
          { opacity: 0, x: 80 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.6",
        )
        .fromTo(
          textRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.5",
        )
        .fromTo(
          buttonRef.current,
          { opacity: 0, scale: 0.8 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "back.out(1.7)",
          },
          "-=0.3",
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const router = useRouter();
  const handleNavigate = () => {
    router.push("/company/about-us");
  };

  return (
    <section ref={sectionRef} className="py-16 lg:px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* LEFT SIDE – VIDEO */}
          <div ref={videoRef} className="w-full rounded-3xl overflow-hidden">
            <video
              className="w-full lg:h-[440px] md:h-[400px] h-[320px] object-cover"
              src="/assets/videos/about.mp4"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>

          {/* RIGHT SIDE – CONTENT */}
          <div className="text-center lg:text-left">
            <h2
              ref={headingRef}
              className="text-[24px] lg:text-[40px] font-[500] leading-tight"
            >
              Designed & <br className="lg:block hidden" /> Built .
            </h2>

            <p
              ref={textRef}
              className="mt-4 text-gray-600 lg:max-w-md lg:text-[18px]"
            >
              Westline delivers end-to-end interior design and fit-out
              solutions, tailored to residential and commercial spaces. From
              concept development to final execution, every detail is planned
              with care, precision, and purpose.We combine creative vision with
              technical expertise to create spaces that are functional,
              timeless, and aligned with your lifestyle or business identity.
            </p>

            <button
              onClick={handleNavigate}
              ref={buttonRef}
              className="mt-6 inline-flex items-center gap-2 bg-[#8A00B3] text-white px-6 py-3 rounded-md text-sm font-medium hover:bg-[#6e008f] transition"
            >
              About Us →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
