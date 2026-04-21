// src/components/common/loader/PageLoader.jsx
"use client";

export default function PageLoader() {
  return (
    <div className="fixed inset-0 z-[9999] bg-white flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-2 border-[#8a00b3] border-t-transparent rounded-full animate-spin" />
        <p className="text-[#8a00b3] font-medium">Loading...</p>
      </div>
    </div>
  );
}
