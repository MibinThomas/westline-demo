"use client";
import React, { useState } from "react";
import { toast } from "react-toastify";
import emailjs from "@emailjs/browser";

export default function FormSubmission() {
  const [formData, setFormData] = useState({
    title: "Contact Form",
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, phone, service, message } = formData;
    if (!name || !email || !phone || !message) {
      toast.info("Please fill all the fields");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      emailjs
        .send("service_st9nhbc", "template_trbdlrr", formData, "_6yjPxJySsbXQcHPE")
        .then(() => {
          toast.success("Message sent successfully!");
          setIsSubmitted(true);
          setFormData({
            name: "",
            email: "",
            phone: "",
            service: "",
            message: "",
          });
          setIsLoading(false);
        })
        .catch((err) => {
          console.error("EmailJS Error:", err);
          toast.error("Something went wrong. Please try again.");
        })
        .finally(() => {
          setIsLoading(false);
        });
    }, 500);
  };

  return (
    <form className="space-y-4">
      <Input
        label="Name"
        id="name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Your full name"
        required
      />

      <Input
        label="Email Address"
        id="email"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="We'll get back to you here"
        required
      />

      <Input
        label="Phone Number"
        id="phone"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        placeholder="Your phone number"
      />

      <Input
        label="Service"
        id="service"
        name="service"
        value={formData.service}
        onChange={handleChange}
        placeholder="What service are you looking for?"
        required
      />

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-[14px] font-medium text-gray-700 mb-1"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          required
          placeholder="Tell us how we can help"
          className="w-full text-[16px] rounded-lg border border-gray-200 px-4 py-2 outline-none focus:border-blue-500"
        />
      </div>

      {/* submit btn */}
      <div className="w-full">
        <button
          type="button"
          onClick={handleSubmit}
          className="w-full text-[16px] rounded-lg bg-[#8A00B3] py-3 text-white font-medium hover:bg-[#ae03e2] transition"
        >
          {isLoading ? "Sending..." : "Send"}
        </button>
      </div>
      {isSubmitted && (
        <div className="text-primary rounded-md px-2 py-1 w-full text-[16px] text-primary-500 text-center flex items-center m-auto">
          Thank you for choosing us. We will get back to you soon.
        </div>
      )}
    </form>
  );
}

/* ================= INPUT COMPONENT ================= */
function Input({
  label,
  id,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-[14px] font-medium text-gray-700 mb-1"
      >
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-lg text-[16px] border border-gray-200 px-4 py-2 outline-none focus:border-[#8A00B3]"
      />
    </div>
  );
}
