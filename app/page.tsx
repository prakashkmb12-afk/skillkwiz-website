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
      {/* Outer Wrapper */}
      <div className="relative w-full overflow-x-clip bg-white">
        {/* Dark Blue Tech Background */}
        <section
          ref={heroRef}
          className="relative w-full -mt-16 rounded-b-[32px] overflow-hidden pt-28 pb-40 md:pb-52 bg-[#001a5c]"
        >
          <img
            src="/images/homepage/why_choose_banner_2.png"
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
            aria-hidden="true"
          />

          <div className="relative z-20 max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Left Text Block */}
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                Master Your Skills with
                <br />
                Engaging Quizzes!
              </h1>
              <p className="mt-4 text-lg md:text-xl text-white/90 max-w-lg leading-relaxed mx-auto md:mx-0">
                Interactive, fun, and personalized learning designed to boost
                your knowledge effortlessly.
              </p>
              <Link
                href="/services"
                className="mt-7 inline-block bg-[#F43F5E] hover:bg-[#e11d48] text-white font-semibold text-base px-9 py-3.5 rounded-full shadow-lg transition-colors"
              >
                Get Started
              </Link>
            </div>

            {/* Right Globe */}
            <div ref={globeRef} className="shrink-0">
              <img
                src="/images/homepage/home_globe.gif"
                alt="SkillKwiz globe"
                className="w-64 h-64 md:w-[340px] md:h-[340px] object-contain shrink-0"
              />
            </div>
          </div>
        </section>

        {/* Foreground 3D Figures Image */}
        <div
          ref={callCenterRef}
          className="relative z-30 w-full -mt-36 md:-mt-52 pointer-events-none"
        >
          <img
            src="/images/homepage/call-center.png"
            alt="3D figures wearing orange headphones with orange laptops"
            className="w-full h-auto min-h-[280px] object-cover object-bottom block"
          />
        </div>

        {/* Bottom-Left Orange Ribbon */}
        <div
          className="absolute bottom-0 left-0 z-40 bg-[#F59E0B] text-white font-bold text-xl md:text-2xl leading-snug text-center px-10 py-6 pr-16 shadow-md"
          style={{
            clipPath: "polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%)",
          }}
        >
          SkillKwiz – Verified Skills,
          <br />
          Simplified Hiring
        </div>
      </div>

      {/* 4-Slide Banner Carousel */}
      <div className="relative z-20 bg-white pt-10 pb-12">
        <LetterCarousel />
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
