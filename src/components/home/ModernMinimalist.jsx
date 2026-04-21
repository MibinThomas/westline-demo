"use client";

import Image from "next/image";
import React, { useEffect, useState, useRef } from "react";
import { MdArrowOutward } from "react-icons/md";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRouter } from "next/navigation";

/* ================= GSAP PLUGIN ================= */
gsap.registerPlugin(ScrollTrigger);

/* ================= COUNTER COMPONENT ================= */
function Counter({ end, suffix = "+" }) {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = counterRef.current;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 95%",
      once: true,
      onEnter: () => {
        if (startedRef.current) return;
        startedRef.current = true;

        let current = 0;
        const duration = 1300;
        const interval = 20;
        const step = Math.ceil(end / (duration / interval));

        const timer = setInterval(() => {
          current += step;
          if (current >= end) {
            setCount(end);
            clearInterval(timer);
          } else {
            setCount(current);
          }
        }, interval);
      },
    });

    return () => trigger.kill();
  }, [end]);

  return (
    <h3 ref={counterRef} className="text-3xl sm:text-4xl font-[400]">
      {count}
      {suffix}
    </h3>
  );
}

/* ================= MAIN COMPONENT ================= */
export default function ModernMinimalist() {
  const sectionRef = useRef(null);
  const badgeRef = useRef(null);
  const modernRef = useRef(null);
  const minimalistRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%", // 👈 section pakuthi kazhinjal
          toggleActions: "play none none none",
        },
      });

      tl.fromTo(
        badgeRef.current,
        { opacity: 0, x: -120 },
        {
          opacity: 1,
          x: 0,
          duration: 1.4,
          ease: "power2.out",
        },
      )
        .fromTo(
          modernRef.current,
          { opacity: 0, x: -160 },
          {
            opacity: 1,
            x: 0,
            duration: 1.6,
            ease: "power2.out",
          },
          "+=0.2",
        )
        .fromTo(
          minimalistRef.current,
          { opacity: 0, x: -200 },
          {
            opacity: 1,
            x: 0,
            duration: 1.8,
            ease: "power2.out",
          },
          "+=0.2",
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const router = useRouter();

  const handleNavigate = () => {
    router.push("/projects");
  };

  return (
    <section ref={sectionRef} className="mt-4 lg:mt-0 lg:py-10 py-0">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* LEFT BIG IMAGE */}
          <div className="lg:col-span-2 relative rounded-3xl overflow-hidden">
            <Image
              src="/assets/images/home/modern-hero.webp"
              alt="Modern Interior"
              title="Modern Interior"
              width={900}
              height={600}
              className="w-full h-[420px] sm:h-[520px] lg:h-[744px] object-cover"
            />

            {/* BADGE */}
            <span
              ref={badgeRef}
              className="
                absolute bottom-[120px] md:bottom-[140px] lg:bottom-[200px] left-[1px] lg:left-[20px] md:left-[20px] bg-white lg:px-5 px-4  lg:py-1 py-2 rounded-full text-[7px] lg:text-[20px] md:text-[19px] shadow border
              "
            >
              Begin Build
            </span>

            {/* TEXT */}
            <div className="flex flex-col text-[32px] md:text-[48px] lg:text-[50px] font-[500]">
              <span
                ref={modernRef}
                className="
                  absolute
                  bottom-[54px] lg:bottom-[90px] 
                  left-[20px] lg:left-[140px] md:left-[100px]
                "
              >
                Modern
              </span>

              <span
                ref={minimalistRef}
                className="
                  absolute
                  bottom-0
                  left-[60px] lg:left-[220px] md:left-[140px]
                "
              >
                Minimalist
              </span>
            </div>
          </div>

          {/* RIGHT STACKED CARDS */}
          <div className="flex flex-col gap-6">
            <div className="relative rounded-3xl overflow-hidden mt-4 lg:mt-0">
              <video
                src="/assets/videos/modern3.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-[280px] lg:h-[270px] md:h-[390px] object-cover"
              />
              <div className="absolute inset-0 p-5 flex flex-col justify-between">
                <span className="inline-block w-fit text-white text-[14px] border border-white/60 rounded-full px-4 py-1 font-[400] tracking-wide">
                  Design Concept
                </span>
                <div>
                  <p className="text-white/80 text-[16px] lg:text-[16px] leading-relaxed mb-2 line-clamp-3">
                    Clean lines, balanced tones, and thoughtful spatial
                    planning.
                  </p>
                  <p className="text-white text-[26px]  font-medium leading-snug">
                    Refined Living <br /> Spaces .
                  </p>
                </div>
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden mt-4 lg:mt-0">
              <Image
                src="/assets/images/home/modern2.webp"
                alt="Interior"
                title="Interior"
                width={1000}
                height={1000}
                className="w-full h-full object-cover"
              />
              <div className="absolute lg:top-4 top-10 lg:left-4 left-10 z-10">
                <span className="inline-block text-white border border-white/60 rounded-full px-4 py-1 font-medium tracking-wide">
                  Interior Fit-Out
                </span>
                <p className="text-white/80 leading-relaxed mt-3 max-w-[260px]">
                  Precision-led execution with quality materials and detailing.
                </p>
              </div>
              <button
                onClick={handleNavigate}
                className="absolute lg:bottom-0 bottom-3 lg:right-0 right-5 z-10 bg-[#8A00B3] w-18 h-18 lg:w-24 lg:h-24 md:w-30 md:h-30 rounded-full flex items-center justify-center text-white hover:bg-[#8A00B3]/80 transition"
              >
                <MdArrowOutward size={26} />
              </button>
            </div>
          </div>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-20 text-center">
          {[
            { value: 34, label: "Years Experience" },
            { value: 120, label: "Project Completed" },
            { value: 99, label: "Client Satisfaction" },
            { value: 120, label: "Interior Store Members" },
          ].map((item, i) => (
            <div key={i}>
              <Counter end={item.value} />
              <p className="text-sm text-gray-500 mt-2">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
