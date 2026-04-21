//src/components/home/WhyChooseUs.jsx
"use client";
import Image from "next/image";
import React from "react";

function WhyChooseUs() {
  const features = [
    {
      id: 1,
      title: "Design-First Approach",
      desc: " Every project begins with understanding space, purpose, and people.",
      img: "/assets/images/home/why-choose-us-1.webp",
      span: "",
    },
    {
      id: 2,
      title: "Experienced Team",
      desc: "Led by skilled designers, engineers, and fit-out specialists.",
      img: "/assets/images/home/why-choose-us-3.webp",
      span: "",
    },
    {
      id: 3,
      title: "Quality Execution",
      desc: "Precision-driven workmanship with attention to every detail.",
      img: "/assets/images/home/why-choose-us-2.webp",
      span: "lg:row-span-2",
    },
    {
      id: 4,
      title: "End-to-End Solutions.",
      desc: "From concept design to final handover, Westline delivers complete interior solutions. Our integrated approach ensures seamless coordination, clear timelines, and consistent quality throughout the project lifecycle.",
      img: "/assets/images/home/why-choose-us-4.webp",
      span: "lg:col-span-2",
    },
  ];

  return (
    <section className="lg:py-10 mt-14 lg:mt-0">
      <div className="container">
        {/* Title */}
        <h2 className="text-center lg:text-[40px] text-[28px]  font-medium lg:mb-10 mb-8">
          Why choose us
        </h2>
        {/* cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[300px] lg:auto-rows-[260px]">
          {features.map((item) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-3xl bg-gray-200 ${item.span}`}
            >
              {/* Image */}
              <Image
                src={item.img}
                alt={item.title}
                title={item.title}
                fill
                sizes="(max-width:1024px) 100vw, 33vw"
                className="lg:object-cover lg:object-bottom transition-transform duration-500 ease-in-out group-hover:scale-110"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/35 transition duration-500" />

              {/* Text */}
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <h3 className="text-[18px] lg:text-[26px] font-medium">
                  {item.title}
                </h3>
                <p className="mt-1 text-[12px] lg:text-[16px] opacity-80 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
