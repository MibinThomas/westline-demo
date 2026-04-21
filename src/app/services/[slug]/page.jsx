import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import servicesData from "@/src/data/serviceData.json";
import Link from "next/link";

export async function generateStaticParams() {
  return servicesData.services.map((service) => ({
    slug: service.slug,
  }));
}

// ✅ Fully working generateMetadata for App Router
export async function generateMetadata({ params }) {
  // params is a Promise, so we must await it
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  const service = servicesData.services.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found",
      description: "The requested service does not exist.",
    };
  }

  return {
    title: service.metaTitle || service.title,
    description: service.metaDescription || service.shortDescription || "",
  };
}

// ✅ Service Details Page
export default async function ServiceDetailsPage({ params }) {
  const { slug } = await params;

  const service = servicesData.services.find((item) => item.slug === slug);

  if (!service) return <div className="container py-20">Service not found</div>;

  return (
    <section>
      <div className="container mt-20 lg:mt-0 md:mt-22">
        {/* HERO */}
        <div className="relative w-full h-[420px] lg:h-[550px] rounded-2xl overflow-hidden">
          <Image
            src={service.heroImage}
            alt={service.title}
            title={service.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* OVERVIEW */}
        <div className="py-14">
          <div className="">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* SERVICE LIST */}
              <div className="lg:col-span-4 border rounded-xl p-6 shadow-lg">
                <h1 className="text-lg font-semibold mb-5">Our Services</h1>
                <ul className="space-y-3 ">
                  {servicesData.services.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/services/${item.slug}`}
                        title="service Details"
                        className={`flex items-center justify-between text-[16px] pb-3 border-b 
                          ${
                            item.slug === slug
                              ? "font-semibold text-[#8A00B3]"
                              : "text-black hover:text-black"
                          }`}
                      >
                        <span>{item.title}</span>
                        <ArrowUpRight size={14} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* OVERVIEW IMAGE */}
              <div className="lg:col-span-8">
                <div className="relative w-full h-[300px] lg:h-[523px] rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src={service.overviewImage}
                    alt={service.title}
                    title={service.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* CONTENT ONE */}
            <div className="mt-12 max-w-6xl">
              <h2 className="lg:text-3xl text-[22px] text-center lg:text-left font-semibold mb-4">
                {service.contentOne.heading}
              </h2>

              {service.contentOne.paragraphs.map((para, index) => (
                <p
                  key={index}
                  className="text-gray-600 leading-relaxed mb-4 lg:text-[19px] text-[16px] text-center lg:text-left"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* GALLERY */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {service.gallery.map((item) => (
            <div key={item.id} className="group cursor-pointer relative">
              <div className="relative w-full h-[320px] lg:h-[350px] rounded-xl overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  title={item.title}
                  fill
                  className="object-cover "
                />
              </div>
              <p className="mt-3 text-base font-medium text-gray-800">
                {item.title}
              </p>
              <div className="mt-auto flex justify-end absolute lg:bottom-[19px] md:bottom-[12px] bottom-[10px] lg:right-[14px] md:right-[-14px] right-0">
                <span
                  title="services"
                  className="w-15 h-15 rounded-full bg-[#F6F6F6] flex items-center justify-center "
                >
                  <ArrowUpRight size={22} className="text-[#8A00B3]" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CONTENT TWO */}
        <div className="mt-14 max-w-6xl">
          <h3 className="lg:text-3xl text-[22px] text-center lg:text-left font-semibold mb-4">
            {service.contentTwo.heading}
          </h3>

          {service.contentTwo.paragraphs.map((para, index) => (
            <p
              key={index}
              className="text-gray-600 leading-relaxed mb-4 lg:text-[19px] text-[16px] text-center lg:text-left"
            >
              {para}
            </p>
          ))}
        </div>

        {/* CONTENT THREE */}
        {service.contentThree && (
          <div className="mt-14 max-w-6xl">
            <h3 className="lg:text-3xl text-[22px] text-center lg:text-left font-semibold mb-4">
              {service.contentThree.heading}
            </h3>

            {service.contentThree.paragraphs.map((para, index) => (
              <p
                key={index}
                className="text-gray-600 leading-relaxed mb-4 lg:text-[19px] text-[16px] text-center lg:text-left"
              >
                {para}
              </p>
            ))}
          </div>
        )}

        {/* BANNER */}
        <div className="relative h-[350px] lg:h-[550px] rounded-3xl overflow-hidden lg:mt-16 mt-10 mb-10">
          <Image
            src={service.bannerImage}
            alt="Service Banner"
            title="Service Banner"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
