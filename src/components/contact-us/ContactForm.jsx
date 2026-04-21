// src/components/contact-us/ContactForm.jsx
"use client";
import React from "react";
import FormSubmission from "../common/form/FormSubmission";
import Map from "./Map";

function ContactForm() {
  return (
    <section className="mt-20 lg:mt-0 md:mt-22">
      <div className="container mx-auto px-4 sm:px-6 lg:px-0 mb-10">
        {/* Heading */}
        <h1 className="text-[20px]  lg:text-[32px] lg:font-[400] font-semibold text-center lg:text-left">
          Get in Touch With Our Team
        </h1>

        <p className="mt-3 lg:max-w-4xl text-sm sm:text-base text-gray-600 lg:text-left text-center">
          Have a project in mind or need expert interior fit-out solutions? Our
          team is here to answer your questions, understand your requirements,
          and guide you toward the right solutions. Reach out to us today and
          let's bring your vision to life.
        </p>

        {/* Content */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Form */}
          <div className="border border-gray-300 rounded-2xl p-5 sm:p-6 md:p-8 shadow-lg">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-6">
              Get in Touch with Our Team
            </h2>
            <FormSubmission />
          </div>

          {/* Map */}
          <div className="w-full overflow-hidden rounded-2xl">
            <Map />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
