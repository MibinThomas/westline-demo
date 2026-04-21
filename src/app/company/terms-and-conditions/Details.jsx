// src/app/(client)/company/terms-and-condition/Details.jsx

import Link from "next/link";
import React from "react";

const Details = () => {
  return (
    <section className="">
      <div className="container py-10 lg:mb-14">
        <h1 className="text-[20px] md:text-3xl font-bold mb-10 md:mb-16 text-primary text-center">
          Terms & Conditions
        </h1>

        <div className="font-primary ">
          <p className="mb-4 text-[18px]">
            Welcome to <strong>Westline Technical Services LLC</strong>. By
            accessing or using our website and services, you agree to comply
            with and be bound by the following Terms and Conditions. Please read
            them carefully.
          </p>

          <h2 className="text-[18px] font-primary text-primary font-semibold mt-6 mb-2">
            1. Services
          </h2>
          <p className="mb-4 text-[16px]">
            We provide a range of technical and fit-out services as listed on
            our website. All services are subject to availability, site
            assessment, and prior agreement.
          </p>

          <h2 className="text-[18px] font-primary text-primary font-semibold mt-6 mb-2">
            2. User Responsibilities
          </h2>
          <p className="mb-4 text-[16px]">
            You agree to provide accurate information when interacting with our
            platform and not to misuse our services in any way that could harm
            the company, its operations, or its reputation.
          </p>

          <h2 className="text-[18px] font-primary text-primary font-semibold mt-6 mb-2">
            3. Intellectual Property
          </h2>
          <p className="mb-4 text-[16px]">
            All content, including text, images, logos, designs, and branding on
            this site, are the property of Westline Technical Services LLC and
            may not be used, copied, or reproduced without prior written
            permission.
          </p>

          <h2 className="text-[18px] font-primary text-primary font-semibold mt-6 mb-2">
            4. Limitation of Liability
          </h2>
          <p className="mb-4 text-[16px]">
            We are not liable for any damages arising from the use or inability
            to use our website or services, except where required by applicable
            law.
          </p>

          <h2 className="text-[18px] font-primary text-primary font-semibold mt-6 mb-2">
            5. Changes to Terms
          </h2>
          <p className="mb-4 text-[16px]">
            We reserve the right to modify these Terms and Conditions at any
            time. Changes will be posted on this page and will take effect
            immediately upon publication.
          </p>

          <h2 className="text-[18px] font-primary text-primary font-semibold mt-6 mb-2">
            6. Contact Us
          </h2>
          <p className="mb-4 text-[16px]">
            If you have any questions about these Terms and Conditions, please
            contact us via our contact page.
          </p>

          <p className="mt-6 text-[16px]">
            <Link
              href="/contact-us"
              className="underline text-primary"
              title="Contact Us"
            >
              Contact Us
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Details;
