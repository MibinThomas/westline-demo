"use client";

export default function ProjectFilters({ filters, activeFilter, onChange }) {
  return (
    <div className="flex flex-wrap justify-center lg:justify-end gap-2 lg:gap-3">
      {filters.map((item) => (
        <button
          key={item}
          onClick={() => onChange(item)}
          className={`px-5 py-2.5 rounded-full text-[11px] lg:text-[13px] font-bold uppercase tracking-widest transition-all duration-300 border
            ${
              activeFilter === item
                ? "bg-[#8A00B3] text-white border-[#8A00B3] shadow-lg shadow-[#8A00B3]/30 scale-105"
                : "bg-white text-gray-500 border-gray-100 hover:border-[#8A00B3] hover:text-[#8A00B3] shadow-sm"
            }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
