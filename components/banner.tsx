import Link from "next/link";

export default function Banner() {
  return (
    <section className="relative w-full bg-gradient-to-br from-[#00418d] via-[#1b4f9c] to-[#051b3d] text-white py-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Assessments in Secure Centers
          </h2>
          <p className="text-lg md:text-2xl text-white/90 mb-8">
            Verified skills, simplified hiring with accurate insights into your
            workforce.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center text-white py-3 px-8 rounded-full bg-[#f73d5c] text-lg font-medium hover:bg-[#e13250] transition-colors"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}

