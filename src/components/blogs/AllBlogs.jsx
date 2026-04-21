"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import blogData from "@/src/data/blogData.json";

export default function AllBlogs() {
  const blogs = blogData;

  return (
    <section className="mb-10">
      <div className="container mx-auto">
        {/* SECTION HEADER */}
        <div className="mb-12 max-w-xl mt-16">
          <h2 className="lg:text-3xl text-[22px]  font-semibold mb-2 text-center lg:text-left">
            Blogs
          </h2>
          <p className="text-gray-600 text-center lg:text-left">
            Explore ideas, expert tips, and real-world insights from our
            interior design and fit-out projects.
          </p>
        </div>

        {/* BLOG GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 ">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="relative group rounded-[20px] overflow-hidden transition h-[560px] "
            >
              {/* SVG FRAME */}
              <Image
                src="/assets/images/blogs/blog-frame.svg"
                alt="Frame"
                fill
                className="object-cover "
              />

              {/* CONTENT INSIDE FRAME */}
              <div className="relative z-10 flex flex-col h-full">
                {/* IMAGE */}
                <div className="relative h-[240px] overflow-hidden mb-4">
                  <Image
                    src={blog.cardImage}
                    alt={blog.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* TEXT */}
                <div className="p-5">
                  <p className="text-xs text-gray-500 mb-1">
                    {blog.date} · {blog.readTime}
                  </p>
                  <h3 className="text-lg font-semibold mb-2 line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-[15px] text-gray-600 line-clamp-3 mb-4">
                    {blog.description}
                  </p>
                </div>

                {/* BUTTON */}
                <div className="mt-auto flex justify-end">
                  <Link
                    href={`/blogs/${blog.slug}`}
                    className="absolute w-14 h-14 rounded-full bg-[#F6F6F6] flex items-center justify-center text-[#8A00B3] hover:scale-110 transition bottom-[7px] right-[16px] md:bottom-[10px] md:right-[-1px] lg:bottom-[7px] lg:right-[16px]"
                  >
                    <ArrowUpRight size={28} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
