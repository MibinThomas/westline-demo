"use client";
import Image from "next/image";
import React from "react";

function Banner() {
  return (
    <section className="py-10 lg:block hidden">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-6 lg:col-span-1">
            {/* Top Image */}
            <div className="relative h-[240px] rounded-[28px] overflow-hidden">
              <Image
                src="/assets/images/blogs/banner1.webp"
                alt="Interior design"
                title="Interior design"
                fill
                className="object-cover"
              />
            </div>

            {/* Bottom Image */}
            <div className="relative h-[240px] rounded-[28px] overflow-hidden">
              <Image
                src="/assets/images/blogs/banner2.webp"
                alt="Living room"
                title="Living room"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="relative h-[500px] sm:h-[520px] lg:h-[510px] rounded-[28px] overflow-hidden lg:col-span-2">
            <Image
              src="/assets/images/blogs/banner3.webp"
              alt="Dining area"
              title="Dining area"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banner;
