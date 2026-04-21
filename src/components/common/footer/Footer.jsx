// src/components/common/Footer.jsx
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import Image from "next/image";
import React from "react";
import footerLinks from "./footerLinks";
import Link from "next/link";
function Footer() {
  const contactDetails = [
    {
      id: 1,
      icon: <FaPhoneAlt />,
      label: "Phone",
      value: "04-347-1668",
      link: "tel:+0434711668",
    },
    {
      id: 2,
      icon: <FaEnvelope />,
      label: "Email",
      value: "social.westline@gmail.com",
      link: "mailto:social.westline@gmail.com",
    },
    {
      id: 3,
      icon: <FaMapMarkerAlt />,
      label: "Address",
      value: `Westline Technical Service LLC,
Khalifa Nasser Khalifa Belhabala Storage,
Warehouse No: 4,
Near RMC Top Mix Cement Factory,
Al Quoz - 3,
Dubai - 282628`,
      link: "https://maps.app.goo.gl/7fFeP3zCQwFvccGz5",
    },
  ];

  return (
    <footer className="footer w-full min-h-[60vh] flex items-center justify-center bg-black z-[9999] pb-[4rem] md:pb-0 md:pt-10 ">
      <div className="container w-full h-full py-6">
        <div className="flex items-start justify-between lg:flex-row flex-col gap-4 pb-6">
          <div className="footer__logo flex flex-col gap-3">
            <Image
              src="/assets/logo/WESTLINE.svg"
              alt="logo"
              width={1000}
              height={1000}
              className="w-[200px] h-full object-contain"
            />
            <p className="footer__text text-white max-w-[300px] text-[16px] font-primary leading-[1.5]">
              Elevating homes with timeless furniture and exceptional design
              since 2010.
            </p>
          </div>
          <div className="nav-links-container lg:w-[55%] w-full h-full font-primary flex items-start justify-between md:flex-row flex-col gap-6 lg:p-0 md:p-0 p-3">
            {/* Start of Quick links */}
            <div className="product-links flex flex-col gap-2 text-white text-[16px] ">
              <h2 className="font-semibold text-[18px] text-white w-max lg:mb-4 md:text-decoration-underline">
                Quick Links
              </h2>
              {footerLinks.quickLinks.map((link, index) => (
                <Link
                  key={index + link.title}
                  href={link.path}
                  title={link.title}
                  className="text-[14px] md:text-[16px] font-normal w-max hover:underline hover:text-[#8a00b3] transition-all duration-300"
                >
                  {link.title}
                </Link>
              ))}
            </div>
            {/* End of Quick links */}

            {/* Company - links */}
            <div className="company-links flex flex-col gap-2 text-white text-[16px">
              <h2 className="font-semibold text-[18px] text-white w-max lg:mb-4 mb-2 md:text-decoration-underline">
                Company
              </h2>
              {footerLinks.company.map((link, index) => (
                <Link
                  key={index + link.title}
                  href={link.path}
                  title={link.title}
                  className="text-[14px] md:text-[16px] font-normal w-max hover:underline hover:text-[#8a00b3] transition-all duration-300"
                >
                  {link.title}
                </Link>
              ))}
            </div>
            {/* End Company Links Section */}

            {/* Contact Section */}
            <div className="flex flex-col gap-4 text-white lg:max-w-1/3">
              <h2 className="font-semibold text-[18px] lg:mb-4">Contact</h2>

              {contactDetails.map((item) => (
                <Link
                  key={item.id}
                  href={item.link}
                  title={item?.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-[14px] hover:underline hover:text-[#8a00b3] transition-all"
                >
                  <span className="text-[#8a00b3] mt-[2px]">{item.icon}</span>
                  <span className="">{item.value}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
        {/* Copyright */}
        <div className="w-full flex md:flex-row flex-col-reverse md:gap-0 gap-6 items-center justify-between md:py-10 py-4 text-white text-[14px] border-t border-white/20">
          <div className="">
            <p className="text-white text-[14px] w-max">
              © 2026 Westline. All Rights Reserved.
            </p>
          </div>
          {/* terms */}
          <div className="w-max flex items-center justify-center gap-10">
            <Link
              title="Terms & Conditions"
              className="hover:underline hover:text-[#8a00b3] transition-all duration-300"
              rel="noopener noreferrer"
              href="/company/terms-and-conditions"
              target="_blank"
            >
              Terms & Conditions
            </Link>
            <Link
              title="privacy-policy"
              href="/company/privacy-policy"
              className="hover:underline hover:text-[#8a00b3] transition-all duration-300"
              rel="noopener noreferrer"
              target="_blank"
            >
              Privacy Policy
            </Link>
          </div>

          {/* social-media */}
          <div className="flex gap-2.5 items-center md:items-end justify-center flex-col">
            <div className="text-[12px] opacity-50 flex items-center gap-1">
              <span className="">Powered By:</span>
              <Link
                href="https://webeyecraft.com"
                target="_blank"
                rel="noopener noreferrer"
                title="Webeyecraft Technologies Pvt. Ltd."
                className="text-[#8a00b3] hover:underline"
              >
                Webeyecraft Technologies Pvt. Ltd.
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
