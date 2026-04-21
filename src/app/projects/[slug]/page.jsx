import Image from "next/image";
import projectsData from "@/data/projectsData.json";

/* STATIC ROUTES */
export async function generateStaticParams() {
  return projectsData.projects.map((project) => ({
    slug: project.slug,
  }));
}

/* ✅ MUST BE ASYNC */
export default async function ProjectDetailsPage({ params }) {
  const { slug } = await params;

  const project = projectsData.projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <div className="container mx-auto py-20 text-center">
        <h1 className="text-2xl font-semibold">Project not found</h1>
        <p className="text-red-500 mt-2">{slug}</p>
      </div>
    );
  }

  return (
    <section className="mt-20 lg:mt-0 md:mt-22">
      <div className="container mx-auto">
        {/* HERO */}
        <div className="relative w-full lg:h-[75vh] h-[50vh] rounded-3xl overflow-hidden">
          <Image
            src={project.heroImage}
            alt={project.title}
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* INFO */}
        <div className="mt-10 max-w-6xl text-center lg:text-left">
          <h1 className="text-2xl lg:text-4xl font-semibold mb-4">
            {project.title}
          </h1>
          <p className="text-gray-600 leading-relaxed">{project.description}</p>
        </div>

        {/* GALLERY */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14 mb-10">
          {project.gallery.map((img, index) => (
            <div key={index} className="rounded-2xl overflow-hidden">
              <Image
                src={img}
                alt={`${project.title} image ${index + 1}`}
                width={600}
                height={450}
                className="object-cover w-full h-[280px] lg:h-[350px]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
