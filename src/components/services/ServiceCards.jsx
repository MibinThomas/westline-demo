"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import data from "@/data/serviceData.json";
import Image from "next/image";

export default function ServiceCards() {
  const services = data.services;

  return (
    <section className="lg:py-20 py-10">
      <div className="container mx-auto">
        <h1 className="lg:text-4xl text-2xl font-semibold lg:mb-12 mb-10 text-center lg:text-left">
          Our Services
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service) => (
            <div key={service.slug} className="relative min-h-[340px]">
              {/* SVG FRAME */}
              <Image
                src="/assets/images/services/service-frame.svg"
                alt="Service Frame"
                fill
                className="object-contain"
                priority
              />

              {/* CONTENT INSIDE FRAME */}
              <div className="relative z-10 h-full px-12 py-10 flex flex-col ">
                <h2 className="text-[20px] font-semibold uppercase mb-4">
                  {service.title}
                </h2>

                <p className="text-[16px] text-gray-600 leading-relaxed md:line-clamp-5 lg:line-clamp-none ">
                  {service.shortDescription}
                </p>

                {/* BUTTON */}
                <div className="mt-auto flex justify-end absolute lg:bottom-[10px] bottom-[6px] lg:right-[34px] right-[12px]">
                  <Link
                    href={`/services/${service.slug}`}
                    title="services"
                    className="w-12 h-12 rounded-full bg-[#8A00B3] flex items-center justify-center hover:scale-110 transition"
                  >
                    <ArrowUpRight size={18} className="text-white" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
