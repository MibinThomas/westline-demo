"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

const projects = [
  {
    id: 1,
    slug: "contemporary-living",
    title: "Contemporary Living",
    image: "/assets/images/projects/food-and-beverage-1.webp",
    span: "lg:row-span-1",
  },
  {
    id: 2,
    slug: "luxury-residence",
    title: "Luxury Residence",
    image: "/assets/images/projects/project2.webp",

    span: "lg:row-span-2",
  },
  {
    id: 3,
    slug: "hotel-reception",
    title: "Hotel Reception",
    image: "/assets/images/projects/project3.webp",
  },
  {
    id: 4,
    slug: "modern-apartment",
    title: "Modern Apartment",
    image: "/assets/images/projects/residential-1.webp",
    span: "lg:row-span-2",
  },
  {
    id: 5,
    slug: "office-workspace",
    title: "Office Workspace",
    image: "/assets/images/projects/project5.webp",
    span: "lg:row-span-2",
  },
  {
    id: 6,
    slug: "commercial-work-space",
    title: "Commercial Work Space",
    image: "/assets/images/projects/commercial-work-space1.webp",
  },
];

export default function Projects() {
  const router = useRouter();
  const handleNavigate = (slug) => {
    router.push(`/projects/${slug}`);
  }
  return (
    <section className="py-14">
      <div className="container mx-auto px-4">
        {/* Title */}
        <h4 className="mb-10 lg:text-[40px] text-[22px] lg:w-[540px] font-normal text-center lg:text-left capitalize">
          Our Completed Projects
        </h4>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[200px] lg:auto-rows-[250px]">
          {projects.map((item) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-2xl bg-gray-200 ${item.span || ""}`}
            >
              {/* Image */}
              <Image
                src={item.image}
                alt={item.title}
                title={item.title}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
              />

              {/* Overlay Content */}
              <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-center transition duration-500">
                <h3 className="text-white text-base sm:text-lg lg:text-[22px] font-semibold uppercase px-3">
                  {item.title}
                </h3>

                <button
                  onClick={() => handleNavigate(item.slug)}
                  type="button"
                  className="
    mt-3
    px-4 py-2
    bg-secondary
    text-white
    text-[11px] sm:text-[12px]
    font-semibold
    rounded-full
    transition-all duration-500
    opacity-100 translate-y-0
    sm:opacity-0 sm:translate-y-3
    group-hover:opacity-100 group-hover:translate-y-0
  "
                >
                  Know More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Button */}
        <div className="flex justify-center mt-10">
          <button
            onClick={() => router.push("/projects")}
            className="rounded-full text-[14px] bg-secondary px-5 py-3 text-white transition hover:opacity-90"
          >
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
}
