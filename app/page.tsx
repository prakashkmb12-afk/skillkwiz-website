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
      {/* Main Hero Container */}
      <div className="relative bg-white">
        {/* Dark Blue Tech Hero Section */}
        <section
          ref={heroRef}
          className="relative w-full -mt-16 pt-24 md:pt-28 pb-24 sm:pb-36 md:pb-48 bg-[#001a5c] text-white overflow-hidden rounded-b-3xl"
          style={{ zIndex: 1 }}
        >
          {/* Dark Blue Plexus/Network Background */}
          <Image
            src="/images/homepage/why_choose_banner_2.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-95"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#001a5c]/70 via-[#00246b]/45 to-[#001a5c]/60 z-0"
            aria-hidden="true"
          />

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              {/* Left Side Hero Content */}
              <div className="text-center lg:text-left">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight">
                  Master Your Skills with
                  <br />
                  Engaging Quizzes!
                </h1>
                <p className="text-base sm:text-lg text-white/90 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  Interactive, fun, and personalized learning designed to boost
                  your knowledge effortlessly.
                </p>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center bg-[#ff4d6d] hover:bg-[#e63e5d] text-white px-9 py-3 rounded-full font-semibold transition-colors shadow-lg"
                >
                  Get Started
                </Link>
              </div>

              {/* Right Side Rotating Globe */}
              <div ref={globeRef} className="flex justify-center lg:justify-end items-center">
                <Image
                  src="/images/homepage/home_globe.gif"
                  alt="SkillKwiz assessment platform globe"
                  width={460}
                  height={460}
                  className="w-64 sm:w-80 md:w-96 h-auto"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Foreground 3D Figures Overlapping Bottom Edge + Bottom-Left Orange Ribbon */}
        <div className="relative bg-white" style={{ zIndex: 2 }}>
          <div
            ref={callCenterRef}
            className="max-w-7xl mx-auto px-4 sm:px-6 -mt-20 sm:-mt-32 md:-mt-44"
          >
            <Image
              src="/images/homepage/call-center.png"
              alt="3D figures wearing orange headphones with orange laptops"
              width={1920}
              height={980}
              className="w-full h-auto object-contain mx-auto"
              priority
            />
          </div>

          {/* Bottom-Left Orange Ribbon Banner */}
          <div className="relative -mt-4 sm:-mt-8 md:-mt-12 z-30">
            <div
              className="bg-[#e68a00] text-white py-3.5 pl-6 pr-12 sm:pl-10 sm:pr-16 inline-block shadow-md text-center"
              style={{
                clipPath:
                  "polygon(0 0, 92% 0, 100% 50%, 92% 100%, 0 100%)",
              }}
            >
              <h2 className="text-sm sm:text-lg md:text-xl font-bold leading-snug">
                SkillKwiz – Verified Skills,
                <br />
                Simplified Hiring
              </h2>
            </div>
          </div>

          {/* 4-Slide Banner Carousel */}
          <div className="mt-10 mb-12">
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
