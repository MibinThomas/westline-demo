//src/components/about-us/WhoWeAre.jsx
"use client";
import React from "react";

function WhoWeAre() {
  return (
    <section className="lg:mt-12">
      <div className="container text-center relative">
        <h2 className="lg:text-4xl text-2xl font-semibold">Who We Are</h2>

        <div className="flex justify-center my-6">
          <span className="w-[2px] h-24 bg-secondary"></span>
          <span className="w-2 h-2 rounded-full bg-secondary absolute top-24"></span>
        </div>

        <h3 className="lg:max-w-[600px] max-w-[350px] mx-auto font-[500] leading-relaxed lg:text-[21px]">
          Designing spaces with purpose, precision, and lasting value Where
          thoughtful design meets quality.
        </h3>
        <p className="lg:max-w-[80%] max-w-[84%] mx-auto text-gray-600 leading-relaxed mt-4 lg:text-[19px] text-[16px]">
          Westline is a design-led interior fit-out company delivering
          thoughtfully crafted spaces that balance aesthetics, functionality,
          and durability. With a strong focus on detail and execution, we
          transform concepts into environments that feel refined, practical, and
          timeless.Our collaborative approach ensures every project reflects
          clarity, quality, and long-term value.
        </p>
      </div>
    </section>
  );
}

export default WhoWeAre;
