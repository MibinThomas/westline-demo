"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import navLinks from "./navLinks";
import Image from "next/image";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaX } from "react-icons/fa6";

function Header() {
  const mobScreen = 768;
  const [isMobile, setIsMobile] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // detect screen size + reset menu
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= mobScreen;
      setIsMobile(mobile);

      //  close mobile menu when switching to md/desktop
      if (!mobile) {
        setMenuOpen(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="w-full fixed top-0 z-[9999] lg:static   lg:pt-6 ">
      <nav
        className={`navbar lg:w-[84%] mx-auto w-full font-secondary bg-secondary px-4 py-3
        lg:rounded-[13px] flex items-center justify-between
        ${menuOpen && isMobile ? "h-screen flex-col items-start justify-start" : ""}`}
      >
        {/* Logo + Hamburger (mobile & md) */}
        <div className="w-full flex items-center justify-between lg:hidden">
          <Link href="/" className="navbar__logo">
            <Image
              src="/assets/logo/WESTLINE.svg"
              alt="Logo"
              width={1000}
              height={1000}
              className="md:w-[120px] w-[100px] object-contain"
            />
          </Link>

          <button
            className="text-white"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <FaX size={22} /> : <GiHamburgerMenu size={22} />}
          </button>
        </div>

        {/* Desktop Logo */}
        <Link href="/" className="navbar__logo hidden lg:block">
          <Image
            src="/assets/logo/WESTLINE.svg"
            alt="Logo"
            width={1000}
            height={1000}
            className="w-[120px] object-contain"
          />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-10 px-2 font-normal">
          {navLinks.map((nav, index) => (
            <Link key={index} href={nav.url} className="text-white text-[16px]">
              {nav.title}
            </Link>
          ))}
        </ul>

        {/* Desktop Button */}
        <div className="hidden lg:flex items-center">
          <Link
            href={"tel:043471668"}
            target="_blank"
            title="contact"
            className="bg-transparent px-6 py-2 text-white text-[15px]
            border border-white rounded-[13px]
            hover:bg-white hover:text-[#8a00b3]
            transition-all duration-300"
          >
            Get in Touch
          </Link>
        </div>

        {/* Mobile Menu */}
        {isMobile && menuOpen && (
          <div className="w-full flex flex-col gap-8 mt-10">
            {navLinks.map((nav, index) => (
              <Link
                key={index}
                href={nav.url}
                title="nav_link"
                className="text-white text-[20px]"
                onClick={() => setMenuOpen(false)}
              >
                {nav.title}
              </Link>
            ))}

            <button
              className="mt-10 w-fit bg-white text-[#8a00b3]
              px-6 py-3 rounded-[13px]"
              href={"tel:043471668"}
              target="_blank"
              title="contact"
            >
              Get in Touch
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;
