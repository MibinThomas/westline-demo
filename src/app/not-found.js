import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[550px] items-center justify-center bg-white px-4 text-[#8a00b3]">
      <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:gap-6 sm:text-left">
        
        <h1 className="text-5xl font-semibold sm:text-6xl">
          404
        </h1>

        {/* Divider */}
        <span className="h-px w-16 bg-[#8a00b3]/40 sm:h-14 sm:w-px md:block hidden" />

        <div className="flex flex-col">
          <p className="text-base sm:text-[20px]">
            This page could not be found.
          </p>

          <Link
            href="/"
            className="lg:mt-1 mt-2 text-base underline sm:text-[18px]"
          >
            Go home
          </Link>
        </div>
      </div>
    </section>
  );
}
