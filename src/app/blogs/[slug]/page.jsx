export const metadata = {
  title: " Fit Out Companies in Dubai Insights | Westline Blog Hub",
  description:
    "Explore insights and updates from fit out companies in dubai with expert guides on interiors, trends, and execution. Read more with Westline Technical today!",
  alternates: {
    canonical: "https://westlinets.com/blogs/",
  },
};

import Image from "next/image";
import blogData from "@/src/data/blogData.json";
import { notFound } from "next/navigation";

/* STATIC ROUTES */
export function generateStaticParams() {
  return blogData.map((blog) => ({
    slug: blog.slug,
  }));
}

/* MUST BE ASYNC (Next.js 15+) */
export default async function BlogDetailsPage({ params }) {
  const { slug } = await params;

  const blog = blogData.find((item) => item.slug === slug);

  if (!blog) notFound();

  return (
    <section className="mt-20 lg:mt-0 md:mt-22">
      <div className="container mx-auto">
        {/* ================= HERO ================= */}
        <div className="relative h-[60vh] sm:h-[70vh] lg:h-[80vh] rounded-[24px] overflow-hidden">
          <Image
            src={blog.heroImage}
            alt={blog.title}
            fill
            className="object-cover"
            priority
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40" />

          {/* Content */}
          <div className="absolute inset-0 flex items-end lg:items-center px-4 sm:px-6 lg:px-10">
            <div className="max-w-xl text-white pb-6 lg:pb-0">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-3 sm:mb-4">
                {blog.title}
              </h1>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                {blog.description}
              </p>
            </div>
          </div>
        </div>

        {/* ================= CONTENT ================= */}
        <div className="max-w-6xl mt-14 sm:mt-20">
          {blog.contentBlocks.map((block, index) => {
            if (block.type === "content") {
              return (
                <ContentBlock
                  key={index}
                  number={block.number}
                  title={block.title}
                  text={block.text}
                />
              );
            }

            if (block.type === "image") {
              return (
                <div key={index} className="my-10 sm:my-14">
                  <div className="relative h-[260px] sm:h-[380px] lg:h-[530px] rounded-[24px] overflow-hidden">
                    <Image
                      src={block.image}
                      alt={block.alt}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              );
            }

            if (block.type === "conclusion") {
              return (
                <div key={index} className="mt-14 mb-10">
                  <h3 className="text-xl lg:text-2xl font-semibold mb-4">
                    {block.title}
                  </h3>
                  <p className="text-gray-600 lg:text-[19px] leading-relaxed">
                    {block.text}
                  </p>
                </div>
              );
            }

            return null;
          })}
        </div>
      </div>
    </section>
  );
}

/* ================= REUSABLE BLOCK ================= */
function ContentBlock({ number, title, text }) {
  return (
    <div className="mb-10 sm:mb-12">
      <h3 className="text-base sm:text-lg font-semibold mb-3 flex gap-2">
        <span className="text-[#8A00B3]">{number}</span>
        {title}
      </h3>
      <p className="text-sm lg:text-[18px] text-gray-600 leading-relaxed">
        {text}
      </p>
    </div>
  );
}
