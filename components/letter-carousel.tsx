"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  title: string;
  alt: string;
  image: string;
  positionClass: string;
}

const slides: CarouselSlide[] = [
  {
    title: "Skill Assessment",
    alt: "Drivers License verification",
    image: "/images/homepage/Carousel/Drivers License.jpg",
    positionClass: "top-8 left-8 md:top-12 md:left-14 text-left",
  },
  {
    title: "Quiz Excellence",
    alt: "Pick a laptop assessment",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    positionClass: "top-8 left-8 md:top-12 md:left-14 text-left",
  },
  {
    title: "Learning Journey",
    alt: "Secure testing center",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    positionClass: "top-8 left-8 md:top-12 md:left-14 text-left",
  },
  {
    title: "Hiring Simplified",
    alt: "Skill Library",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    positionClass: "top-8 left-1/2 -translate-x-1/2 text-center",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  const prevSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="relative overflow-hidden rounded-2xl bg-white shadow-xl">
        <div className="relative h-[320px] sm:h-[400px] md:h-[460px] w-full bg-white">
          {slides.map((slide, index) => (
            <div
              key={slide.image}
              className={`absolute inset-0 w-full h-full bg-white transition-all duration-500 ease-in-out ${
                index === currentSlide
                  ? "opacity-100 translate-x-0 z-10"
                  : index < currentSlide
                  ? "opacity-0 -translate-x-full pointer-events-none z-0"
                  : "opacity-0 translate-x-full pointer-events-none z-0"
              }`}
              aria-hidden={index !== currentSlide}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover object-center opacity-100"
                priority={index === 0}
              />
              <h3
                className={`absolute z-10 ${slide.positionClass} text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#2563EB] via-[#7C8E7A] to-[#FACC15] bg-clip-text text-transparent tracking-tight whitespace-nowrap`}
              >
                {slide.title}
              </h3>
            </div>
          ))}
        </div>

        {/* Navigation buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 bg-white/85 hover:bg-white p-2 rounded-full shadow-md z-20 transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 text-[#00418d]" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 bg-white/85 hover:bg-white p-2 rounded-full shadow-md z-20 transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 text-[#00418d]" />
        </button>

        {/* Pagination dots */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
          {slides.map((slide, index) => (
            <button
              key={slide.alt}
              onClick={() => setCurrentSlide(index)}
              className={`h-2.5 rounded-full transition-all ${
                index === currentSlide
                  ? "bg-[#f73e5d] w-8"
                  : "bg-white/80 w-2.5 hover:bg-white"
              }`}
              aria-label={`Go to slide ${index + 1}: ${slide.alt}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
