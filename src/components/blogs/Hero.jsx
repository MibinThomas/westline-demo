// rsc/components/blogs/Hero.jsx
"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="mt-20 lg:mt-0">
      <div className="container mx-auto">
        <div className="relative h-[60vh] sm:h-[70vh] lg:h-[80vh] rounded-[18px] overflow-hidden">
          {/* IMAGE */}
          <Image
            src="/assets/images/blogs/hero.webp"
            alt="Blog Hero"
            title="Blog Hero"
            fill
            className="object-cover"
            priority
          />

          {/* OVERLAY */}
          <div className="absolute inset-0 bg-black/40" />

          {/* CONTENT */}
          <div className="absolute inset-0 flex items-center lg:items-start">
            <div className="w-full p-6 sm:p-10 lg:p-12 lg:max-w-xl text-white">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-4">
                Ideas That Shape Interiors
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-white/90">
                Insights, trends, and stories from the world of interior design
                and professional fit-out.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
