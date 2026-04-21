// src/components/about-us/MissionVision.jsx
"use client";

import Image from "next/image";
import React from "react";

function MissionVision() {
  return (
    <section className="py-12 sm:py-16">
      <div className="container mx-auto space-y-14 sm:space-y-16">
        {/* Heading */}
        <h2 className="text-center text-2xl sm:text-3xl lg:text-4xl font-semibold">
          Our Mission & Vision
        </h2>

        {/* ===== Mission ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image */}
          <div className="rounded-xl overflow-hidden">
            <Image
              src="/assets/images/about-us/mission.webp"
              alt="Our Mission"
              title="Our Mission"
              width={600}
              height={500}
              className="w-full h-[260px] sm:h-[340px] lg:h-[460px] object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">
              Our Mission
            </h3>
            <p className="text-gray-600 lg:text-[18px] leading-relaxed mb-3 sm:mb-4">
              Our mission is to deliver thoughtfully designed interior fit-out
              and technical solutions that combine functionality, aesthetics,
              and precision. We aim to transform spaces into efficient,
              inspiring environments that align with our clients’ operational
              and lifestyle needs.
            </p>
            <p className="text-gray-600 lg:text-[18px] sm:text-base leading-relaxed">
              Our mission is to deliver thoughtfully designed interior fit-out
              and technical solutions that combine functionality, aesthetics,
              and precision. We aim to transform spaces into efficient,
              inspiring environments that align with our clients’ operational
              and lifestyle needs.By adopting modern techniques, premium
              materials, and skilled workmanship, we strive to exceed
              expectations while maintaining transparency and long-term value in
              every project we undertake.
            </p>
          </div>
        </div>

        {/* ===== Vision ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <h3 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">
              Our Vision
            </h3>
            <p className="text-gray-600 lg:text-[18px] leading-relaxed mb-3 sm:mb-4">
              Our vision is to become a trusted leader in interior fit-out and
              technical services across the region, known for reliability,
              innovation, and excellence in execution. We aspire to set new
              benchmarks in quality-driven project delivery.
            </p>
            <p className="text-gray-600 lg:text-[18px] leading-relaxed">
              We envision creating spaces that are not only visually refined but
              also practical, sustainable, and future-ready. Through continuous
              improvement and evolving design practices, we aim to contribute
              meaningful value to the built environment.By fostering strong
              client relationships and investing in skilled teams and advanced
              processes, we seek to grow responsibly while shaping environments
              that stand the test of time.
            </p>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 rounded-xl overflow-hidden">
            <Image
              src="/assets/images/about-us/vision.webp"
              alt="Our Vision"
              title="Our Vision"
              width={600}
              height={500}
              className="w-full h-[260px] sm:h-[340px] lg:h-[450px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default MissionVision;
