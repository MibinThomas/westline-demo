// src/app/company/privacy-policy/Details.jsx

"use client";

import Link from "next/link";
import React from "react";

const Details = () => {
  return (
    <section className="">
      <div className="container py-10">
        <h1 className="text-[20px] md:text-[40px] font-bold mb-10 md:mb-16 text-primary text-center">
          Privacy Policy
        </h1>

        <div className="font-primary ">
          <p className="mb-4 md:text-[18px]">
            At <strong>Westline Technical Services LLC</strong>, we are committed
            to protecting your privacy. This policy explains how we collect,
            use, and protect your personal information.
          </p>

          <h2 className="text-[16px] md:text-[18px] font-primary text-primary font-semibold mt-6 mb-2">
            1. Information We Collect
          </h2>
          <p className="mb-4 md:text-[16px]">
            We may collect personal details such as your name, email address,
            phone number, and project-related information when you contact us or
            use our services.
          </p>

          <h2 className="text-[16px] md:text-[18px] font-primary text-primary font-semibold mt-6 mb-2">
            2. How We Use Your Information
          </h2>
          <p className="mb-4 md:text-[16px]">
            Your information is used solely to provide and improve our services,
            respond to inquiries, and communicate with you regarding your
            projects.
          </p>

          <h2 className="text-[16px] md:text-[18px] font-primary text-primary font-semibold mt-6 mb-2">
            3. Data Security
          </h2>
          <p className="mb-4 md:text-[16px]">
            We take reasonable measures to protect your information from
            unauthorized access, alteration, or disclosure. However, no method
            of online transmission or storage is completely secure.
          </p>

          <h2 className="text-[16px] md:text-[18px] font-primary text-primary font-semibold mt-6 mb-2">
            4. Sharing of Information
          </h2>
          <p className="mb-4 md:text-[16px]">
            We do not sell or rent your personal information to third parties. We
            may share data only when required by law or when necessary to
            deliver the services you have requested.
          </p>

          <h2 className="text-[16px] md:text-[18px] font-primary text-primary font-semibold mt-6 mb-2">
            5. Changes to This Policy
          </h2>
          <p className="mb-4 md:text-[16px]">
            This Privacy Policy may be updated from time to time. Any changes
            will be reflected on this page.
          </p>

          <p className="mt-6 text-[16px]">
            If you have any questions about this Privacy Policy, please{" "}
            <Link
              href="/contact-us"
              title="Contact Us"
              className="underline text-primary"
            >
              contact us
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
};

export default Details;
