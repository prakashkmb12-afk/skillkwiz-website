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
      <section className="relative w-full max-w-[1440px] mx-auto overflow-hidden bg-white">
        {/* Dark Blue Tech Background */}
        <div className="relative w-full -mt-16 rounded-b-[32px] overflow-hidden pt-36 md:pt-44 pb-28 md:pb-36">
          <img
            src="/images/homepage/why_choose_banner_2.png"
            alt="Tech network background"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#071B44]/55" />

          <div className="relative z-20 max-w-[1280px] mx-auto px-6 md:px-14 flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Left Text Column */}
            <div className="max-w-[600px] text-left">
              <h1 className="text-4xl sm:text-5xl md:text-[52px] font-bold text-white leading-[1.12] tracking-tight">
                Master Your Skills with
                <br />
                Engaging Quizzes!
              </h1>
              <p className="mt-4 text-base md:text-[20px] text-white/90 leading-[1.45] max-w-[500px]">
                Interactive, fun, and personalized learning designed to boost your
                knowledge effortlessly.
              </p>
              <a
                href="#login"
                className="mt-6 inline-flex items-center justify-center rounded-full bg-[#F44B68] hover:bg-[#e13b58] text-white font-semibold text-base px-8 py-3 shadow-md transition"
              >
                Get Started
              </a>
            </div>

            {/* Right Rotating Globe */}
            <img
              src="/images/homepage/home_globe.gif"
              alt="Global skill assessment"
              className="w-52 h-52 sm:w-60 sm:h-60 md:w-[280px] md:h-[280px] object-contain shrink-0"
            />
          </div>
        </div>

        {/* Full-Width 3D Figures Overlapping Bottom Edge of Blue Section */}
        <div className="relative z-30 w-full -mt-20 md:-mt-28 pointer-events-none">
          <img
            src="/images/homepage/call-center.png"
            alt="Candidates taking skill assessments"
            className="w-full h-auto max-h-[380px] block object-contain object-bottom mx-auto"
          />
        </div>

        {/* Bottom-Left Orange Ribbon Banner */}
        <div
          className="absolute bottom-0 left-0 z-40 bg-[#EC8F1A] text-white font-semibold text-base sm:text-lg md:text-[20px] leading-[1.3] text-center px-8 sm:px-12 py-3.5 sm:py-4 pr-14 sm:pr-16"
          style={{ clipPath: "polygon(0 0, 100% 0, 88% 100%, 0 100%)" }}
        >
          SkillKwiz – Verified Skills,
          <br />
          Simplified Hiring
        </div>
      </section>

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
