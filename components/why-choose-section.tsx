import Link from "next/link";

const features = [
  {
    title: "Skill Library",
    description:
      "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    icon: "/images/homepage/books.gif",
  },
  {
    title: "Secure Testing",
    description:
      "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition, security numbers, which are then periodically validated throughout the test.",
    icon: "/images/homepage/guard.gif",
  },
  {
    title: "Flexible Pricing",
    description:
      "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
    icon: "/images/homepage/dollar.gif",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-16 bg-[#00418d] text-white relative overflow-hidden">
      {/* Background banners */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          className="w-full h-full object-cover opacity-80"
          aria-hidden="true"
        />
        <div className="absolute inset-0 flex justify-center items-end opacity-25 pointer-events-none">
          <img
            src="/images/homepage/home_globe.gif"
            alt=""
            className="w-full max-w-2xl"
            aria-hidden="true"
          />
        </div>
        <div className="absolute inset-0 bg-[#051b3d]/35" aria-hidden="true" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
          Why Choose{" "}
          <span className="text-white">
            Skill<span className="text-[#f73e5d]">Kwiz</span>
          </span>{" "}
          ?
        </h2>
        <p className="text-center max-w-3xl mx-auto mb-12 text-sm md:text-base text-white/90">
          Discover our unique value propositions designed to enhance your
          recruitment strategy. Experience the difference SkillKwiz can make
          in your organization.
        </p>

        {/* Responsive 3-card grid with smooth hover transitions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-14 items-stretch">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`bg-white rounded-xl p-6 text-gray-900 shadow-lg flex flex-col items-center text-center transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-2xl ${
                index === 1 ? "md:-translate-y-2 md:ring-2 md:ring-[#f6c648]" : ""
              }`}
            >
              <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden mb-4 shrink-0">
                <img
                  src={feature.icon}
                  alt={feature.title}
                  className="w-14 h-14 object-contain"
                />
              </div>
              <h3 className="text-[#00418d] text-xl font-bold mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center relative z-20">
          <h3 className="text-2xl font-bold mb-3">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-6 text-sm md:text-base text-white/90">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-semibold hover:bg-[#f2c622] transition-colors shadow-md"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
