//src/components/contact-us/Map.jsx
"use client";
import Link from "next/link";
import React from "react";

function Map() {
  return (
    <section className="">
      <div className="space-y-6">
        {/* Contact Info */}
        <div className="text-center lg:text-left">
          <h4 className="lg:text-[22px] text-[18px] font-medium text-gray-900">
            Prefer a Direct Approach?
          </h4>
          <p className="mt-2 text-gray-500 lg:text-[18px]">
            <Link
              href="tel:043471668"
              className="hover:text-purple-600 transition"
            >
              04-347-1668
            </Link>
          </p>
          <Link href="mailto:social.westline@gmail.com" className="text-gray-500 lg:text-[18px] hover:text-purple-600 transition ">social.westline@gmail.com</Link>
          <p className="text-gray-500 lg:text-[18px] mt-1">
            Monday to friday, 9 AM - 6 PM (GST)
          </p>
        </div>

        {/* Map */}
        <div className="w-full h-[508px] shadow-lg border-gray-400 rounded-xl overflow-hidden border">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3433.262915250757!2d55.21885297537978!3d25.13634297775027!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjXCsDA4JzEwLjgiTiA1NcKwMTMnMTcuMSJF!5e1!3m2!1sen!2sin!4v1770106445766!5m2!1sen!2sin"
            className="w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

export default Map;
