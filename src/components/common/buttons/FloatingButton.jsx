// src/components/common/FloatingButton.jsx
"use client";

import Link from "next/link";
import React from "react";
import { FaWhatsapp, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const floatingButtons = [
  {
    id: 1,
    label: "+04-347-1668",
    title: "phone",
    icon: <FaPhoneAlt size={16} />,
    href: "tel:043471668",
  },
  {
    id: 2,
    label: "+971 58 575 1668",
    title: "whatsapp",
    icon: <FaWhatsapp size={16} />,
    href: "https://wa.me/971585751668",
  },
  {
    id: 3,
    label: " info@westlinets.com",
    title: "mail",
    icon: <FaEnvelope size={16} />,
    href: "mailto:info@westlinets.com",
  },
];

export default function FloatingButton() {
  return (
    <div className="fixed top-1/2 right-0 -translate-y-1/2 z-30">
      <div className="flex flex-col gap-4">
        {floatingButtons.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            title={item.title}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group
              relative
              left-[169px]
              hover:left-[-10px]
              transition-all
              duration-600
              ease-out
              flex
              items-center
              gap-1
            "
          >
            {/* Icon */}
            <div className="flex items-center justify-center h-[35px] w-[35px] bg-secondary rounded-tr-[10px] rounded-bl-[10px]">
              <span className="text-white">{item.icon}</span>
            </div>
            {/* Label */}
            <div className="h-[35px] bg-secondary rounded-bl-[10px] flex items-center">
              <span className="px-4 text-[14px] text-white whitespace-nowrap">
                {item.label}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
