"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  const [scrollStage, setScrollStage] = useState(0);
  const [isCallCenterVisible, setIsCallCenterVisible] = useState(false);
  const globeRef = useRef<HTMLDivElement>(null);
  const callCenterRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 100) {
        setScrollStage(0);
      } else if (scrollY < 400) {
        setScrollStage(1);
      } else {
        setScrollStage(2);
      }
    };

    const observerOptions: IntersectionObserverInit = {
      threshold: 0.2,
      rootMargin: "-100px",
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry: IntersectionObserverEntry) => {
        if (entry.target === callCenterRef.current) {
          setIsCallCenterVisible(entry.isIntersecting);
        }
      });
    };

    const observer = new IntersectionObserver(
      handleIntersection,
      observerOptions
    );

    if (callCenterRef.current) {
      observer.observe(callCenterRef.current);
    }

    window.addEventListener("scroll", handleScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Main container with relative positioning */}
      <div className="relative">
        {/* Video Section at the top */}
        <section
          ref={heroRef}
          className="relative w-full min-h-[520px] md:min-h-[600px] bg-[#00418d] text-white overflow-hidden"
          style={{ zIndex: 1 }}
        >
          {/* Background Video */}
          <video
            className="absolute top-0 left-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/aboutpage/about_video.png"
          >
            <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-[#051b3d]/45 z-0" />

          <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 relative z-10 h-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Assessments in Secure Centers
                </h1>
                <p className="text-base md:text-lg text-white/90 mb-8 max-w-xl">
                  Verified skill assessments designed to help employers hire
                  with confidence and candidates showcase real talent.
                </p>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-8 py-3 rounded-full font-medium hover:bg-[#e13250] transition-colors shadow-md"
                >
                  Get Started
                </Link>
              </div>

              {/* Globe Image positioned to the right of the text */}
              <div ref={globeRef} className="flex justify-center items-center">
                <Image
                  src="/images/homepage/home_globe.gif"
                  alt="SkillKwiz assessment platform"
                  width={600}
                  height={400}
                  className="w-full max-w-md h-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Call Center Banner Image */}
        <div
          ref={callCenterRef}
          className="relative w-full -mt-12 md:-mt-20"
          style={{ zIndex: 2 }}
        >
          <Image
            src="/images/homepage/call-center.png"
            alt="Call center agents with headsets"
            width={1920}
            height={980}
            className="w-full h-auto object-cover"
          />
        </div>

        {/* SkillKwiz Ribbon Tag - Positioned cleanly below the call center image */}
        <div className="relative -mt-6 md:-mt-10 overflow-hidden" style={{ zIndex: 3 }}>
          <div
            className="bg-[#e68a00] text-white py-3.5 pl-6 pr-12 sm:pl-8 sm:pr-14 inline-block shadow-md"
            style={{
              clipPath:
                "polygon(0 0, calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%)",
            }}
          >
            <h2 className="text-base sm:text-xl font-bold">
              SkillKwiz – Verified Skills, Simplified Hiring
            </h2>
          </div>

          {/* 4-Slide Banner Carousel */}
          <div className="mt-8 mb-12">
            <LetterCarousel />
          </div>
        </div>
      </div>

      {/* Rest of the content */}
      <div className="bg-white relative" style={{ zIndex: 3 }}>
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
