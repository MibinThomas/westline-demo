//src/components/about-us/Features.jsx
"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

function Features() {
  const router = useRouter();
  return (
    <section className="py-10 lg:mt-16">
      <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Image */}
        <div className="rounded-xl overflow-hidden">
          <Image
            src="/assets/images/about-us/featured.webp"
            alt="Modern Interior"
            title="Modern Interior"
            width={600}
            height={500}
            className="object-cover w-full lg:h-[750px] h-[400px]"
          />
        </div>

        {/* Right Content */}
        <div>
          <h3 className="lg:text-2xl text-[22px] font-semibold text-center lg:text-left">
            Harmony in Design
          </h3>
          <p className="mt-3 text-gray-600 text-center lg:text-left">
            We believe great interiors are created when form and function work
            in perfect balance. Our designs are driven by clean layouts,
            purposeful detailing, and materials that enhance both comfort and
            visual appeal. Each space is carefully planned to support the way
            people live, work, and interact.
          </p>

          <h3 className="lg:text-2xl text-[22px] text-center lg:text-left font-semibold mt-8">
            Timeless Elegance
          </h3>
          <p className="mt-3 text-gray-600 text-center lg:text-left">
            Our design approach embraces neutral palettes, balanced contrasts,
            and refined finishes that stand the test of time. By combining
            modern sensibilities with enduring design principles, we create
            interiors that remain relevant, elegant, and welcoming for years to
            come.
          </p>

          {/* Feature Pills */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-10 md:max-w-full max-w-[280px] ms-12 lg:ms-0 ">
            {[
              "End-to-end Interior & Fit-Out Solutions",
              "Custom Joinery & Woodwork",
              "High-Quality Materials & Finishes",
              " Precision Execution & Project Management",
            ].map((item, i) => (
              <div key={i} className="relative flex items-center ">
                {/* Circle */}
                <span className="w-14 h-14 bg-secondary rounded-full absolute -left-6"></span>

                {/* Text Box */}
                <div className="border border-[#8A00B3] rounded-tr-[18px] px-18 py-3 pl-10 ">
                  <span className="text-[14px] text-[#8A00B3] font-medium">
                    {item}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-10">
            <button
              onClick={() => router.push("/projects")}
              className="px-22 py-3 bg-[#8A00B3] text-white text-[16px] rounded-tr-[18px] rounded-l-[14px]"
            >
              Explore Our Work
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Features;
