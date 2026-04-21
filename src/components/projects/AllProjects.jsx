"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, LayoutGrid, ChevronRight } from "lucide-react";
import { gsap } from "gsap";
import ProjectFilters from "./ProjectFilters";
import projectsData from "@/data/projectsData.json";

export default function AllProjects() {
  const { filters, projects } = projectsData;

  const [activeFilter, setActiveFilter] = useState("All");
  const [isSmallOrMedium, setIsSmallOrMedium] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const gridRef = useRef(null);

  // Detect screen size
  useEffect(() => {
    const handleResize = () => {
      setIsSmallOrMedium(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Filter animation
  useEffect(() => {
    if (gridRef.current) {
      const items = gridRef.current.querySelectorAll('.project-card');
      gsap.fromTo(items, 
        { opacity: 0, y: 30, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.1, ease: "power2.out" }
      );
    }
  }, [activeFilter, showAll]);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setShowAll(false);
  };

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((item) => item.category === activeFilter);

  const visibleProjects =
    isSmallOrMedium && !showAll
      ? filteredProjects.slice(0, 6)
      : filteredProjects;

  return (
    <section className="py-20 lg:py-32 bg-[#fafafa]">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-[#8A00B3]/10 rounded-lg text-[#8A00B3]">
                <LayoutGrid size={20} />
              </div>
              <span className="text-[12px] uppercase tracking-widest font-bold text-gray-400">Project Gallery</span>
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold font-primary leading-tight text-gray-900 mb-4">
              Explore Our <span className="text-[#8A00B3]">Design</span> Excellence
            </h2>
            <p className="text-gray-500 font-secondary text-sm lg:text-base leading-relaxed">
              Browse through our comprehensive portfolio of interior solutions, from bespoke furniture to complete turnkey fit-outs.
            </p>
          </div>
          
          <div className="lg:mb-2">
            <ProjectFilters
              filters={filters}
              activeFilter={activeFilter}
              onChange={handleFilterChange}
            />
          </div>
        </div>

        <div 
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-[300px] lg:auto-rows-[320px] gap-8"
        >
          {visibleProjects.map((item, index) => (
            <div
              key={item.id}
              className={`project-card relative overflow-hidden rounded-[2rem] group shadow-sm hover:shadow-2xl transition-all duration-500
                ${!isSmallOrMedium && activeFilter === "All"
                  ? `${item.colSpan || ""} ${item.rowSpan || ""}`
                  : ""
                }
              `}
            >
              <div className="absolute inset-0 z-0">
                <Image
                  src={item.image}
                  alt={item.title}
                  title={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Modern Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500 z-10" />

              {/* Content Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 z-20">
                <div className="flex flex-col transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="mb-2">
                    <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] uppercase tracking-widest font-bold text-white border border-white/20">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="text-xl lg:text-2xl font-bold text-white font-primary mb-3 leading-tight opacity-90 group-hover:opacity-100 italic transition-opacity">
                    {item.title}
                  </h3>
                  
                  {/* Expanded on Hover */}
                  <div className="overflow-hidden h-0 group-hover:h-auto opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <p className="text-gray-300 text-xs lg:text-sm font-secondary line-clamp-2 mb-6 leading-relaxed">
                      {item.description}
                    </p>
                    <Link 
                      href={`/projects/${item.slug}`} 
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#8A00B3] text-white rounded-full text-xs font-bold hover:bg-white hover:text-[#8A00B3] transition-all duration-300 shadow-lg shadow-[#8A00B3]/30"
                    >
                      View Details
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Animated Corner Link - Mobile Only */}
              {isSmallOrMedium && (
                <Link href={`/projects/${item.slug}`} className="absolute top-6 right-6 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white z-30">
                  <ChevronRight size={20} />
                </Link>
              )}
            </div>
          ))}
        </div>

        {isSmallOrMedium && !showAll && filteredProjects.length > 6 && (
          <div className="text-center mt-16 animate-bounce">
            <button
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-3 px-8 py-4 text-sm font-bold rounded-full bg-black text-white hover:bg-[#8A00B3] transition-all duration-300 shadow-xl"
            >
              Load More Masterpieces
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
