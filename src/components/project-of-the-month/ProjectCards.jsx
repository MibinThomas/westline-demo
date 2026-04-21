// src/components/common/project-of-the-month/ProjectCards.jsx
"use client";

import Image from "next/image";
import React from "react";

const projects = [
  { id: 1, image: "/assets/images/projects/project2.webp" },
  { id: 2, image: "/assets/images/projects/commercial-work-space1.webp" },
  { id: 3, image: "/assets/images/projects/project3.webp" },
  { id: 4, image: "/assets/images/projects/residential-2.webp" },
  { id: 5, image: "/assets/images/projects/food-and-beverage-1.webp" },
  { id: 6, image: "/assets/images/projects/project5.webp" },
];

function ProjectCards() {
  return (
    <section className="py-10">
      <div className="container mx-auto">
        {/* project cards */}
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="relative lg:h-[380px] h-[310px] w-full overflow-hidden rounded-xl shadow-2xl"
            >
              <Image
                src={project.image}
                alt="Project of the Month preview"
                title="Project of the Month preview"
                fill
                priority
                className="object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectCards;