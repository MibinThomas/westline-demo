"use client";

import React, { useEffect, useRef } from "react";
import { AiOutlineAppstore } from "react-icons/ai";
import { MdOutlineArrowOutward } from "react-icons/md";
import gsap from "gsap";
import { useRouter } from "next/navigation";
import servicesData from "@/src/data/serviceData.json";

function Services() {
  const marqueeRef = useRef(null);
  const router = useRouter();

  // 🔥 only first 4 services
  const services = servicesData.services.slice(0, 4);
  const marqueeServices = [...services, ...services]; // for smooth loop

  useEffect(() => {
    const el = marqueeRef.current;

    const tween = gsap.to(el, {
      xPercent: -50,
      duration: 20,
      ease: "none",
      repeat: -1,
      modifiers: {
        xPercent: gsap.utils.wrap(-50, 0),
      },
    });

    el.addEventListener("mouseenter", () => tween.pause());
    el.addEventListener("mouseleave", () => tween.play());

    return () => tween.kill();
  }, []);

  return (
    <section className="lg:py-10 overflow-hidden">
      <div className="container mx-auto px-4">
        <h2 className="text-[28px] lg:text-[38px] text-center">
          Services we provide
        </h2>

        {/* MARQUEE */}
        <div className="relative mt-12 overflow-hidden">
          <div ref={marqueeRef} className="flex w-max gap-6">
            {marqueeServices.map((service, index) => (
              <div
                key={index}
                className="
                  w-[320px] sm:w-[360px] lg:w-[400px]
                  border-2 border-[#8A00B3]
                  rounded-2xl p-8 bg-white
                  flex flex-col justify-between
                "
              >
                <div>
                  <AiOutlineAppstore size={30} />

                  <h3 className="uppercase mt-3 text-[18px] sm:text-[20px] font-semibold">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-[15px] sm:text-[16px] text-gray-700">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6">
                  <button
                    onClick={() => router.push(`/services/${service.slug}`)}
                    className="group flex items-center gap-3 border border-black px-4 py-2 rounded-full font-medium transition-all hover:bg-[#8A00B3] hover:border-white hover:text-white"
                  >
                    <span className="text-[15px] sm:text-[16px]">
                      Read More
                    </span>

                    <span className="w-9 h-9 bg-[#8A00B3] rounded-full flex items-center justify-center text-white transition-all group-hover:bg-white group-hover:text-black">
                      <MdOutlineArrowOutward size={18} />
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="flex justify-center mt-8 lg:mt-12">
          <button
            onClick={() => router.push("/services")}
            className="px-6 py-3 rounded-full bg-[#8A00B3] text-white text-[12px] lg:text-[18px]"
          >
            Need More Services ? Click Here
          </button>
        </div>
      </div>
    </section>
  );
}

export default Services;
