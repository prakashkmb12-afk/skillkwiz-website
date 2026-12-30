"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const pathname = usePathname();

  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-transparent pointer-events-none">
      <nav className="pointer-events-auto flex flex-col w-full md:w-11/12 lg:w-4/5 max-w-5xl mx-auto bg-[#335f92]/95 backdrop-blur-sm text-white md:rounded-b-3xl shadow-md">
        <div className="flex items-center justify-between h-16 px-4 sm:px-8">
          {/* Brand Logo + Text */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group"
            onClick={() => setIsMenuOpen(false)}
          >
            <Image
              src="/images/logo.png"
              alt="SkillKwiz Logo"
              width={36}
              height={36}
              className="h-9 w-9 object-contain shrink-0"
              priority
            />
            <span className="text-xl font-bold tracking-tight text-white whitespace-nowrap group-hover:text-yellow-300 transition-colors">
              SkillKwiz
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <Link
              href="/"
              className={`relative group py-2 text-sm lg:text-base transition-all whitespace-nowrap ${
                pathname === "/"
                  ? "text-[#f6c648] font-semibold"
                  : "text-white hover:text-yellow-200"
              }`}
            >
              <span>Home</span>
              <span
                className={`absolute left-0 bottom-0 w-full h-0.5 bg-[#f6c648] transform origin-left transition-transform duration-300 ${
                  pathname === "/"
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100"
                }`}
              ></span>
            </Link>
            <Link
              href="/about"
              className={`relative group py-2 text-sm lg:text-base transition-all whitespace-nowrap ${
                pathname === "/about"
                  ? "text-yellow-400 font-semibold"
                  : "text-white hover:text-yellow-200"
              }`}
            >
              <span>About Us</span>
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
            <Link
              href="/services"
              className={`relative group py-2 text-sm lg:text-base transition-all whitespace-nowrap ${
                pathname === "/services"
                  ? "text-yellow-400 font-semibold"
                  : "text-white hover:text-yellow-200"
              }`}
            >
              <span>Services</span>
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
            <Link
              href="/blog"
              className={`relative group py-2 text-sm lg:text-base transition-all whitespace-nowrap ${
                pathname === "/blog"
                  ? "text-yellow-400 font-semibold"
                  : "text-white hover:text-yellow-200"
              }`}
            >
              <span>Blog</span>
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2 rounded-md hover:bg-white/10 focus:outline-none z-20"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden flex flex-col items-center py-4 bg-[#335f92] border-t border-white/15 rounded-b-2xl shadow-lg">
            <Link
              href="/"
              className={`relative group py-3 text-base w-full text-center ${
                pathname === "/" ? "text-yellow-400 font-semibold" : "text-white"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              <span>Home</span>
            </Link>
            <Link
              href="/about"
              className={`relative group py-3 text-base w-full text-center ${
                pathname === "/about"
                  ? "text-yellow-400 font-semibold"
                  : "text-white"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              <span>About Us</span>
            </Link>
            <Link
              href="/services"
              className={`relative group py-3 text-base w-full text-center ${
                pathname === "/services"
                  ? "text-yellow-400 font-semibold"
                  : "text-white"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              <span>Services</span>
            </Link>
            <Link
              href="/blog"
              className={`relative group py-3 text-base w-full text-center ${
                pathname === "/blog"
                  ? "text-yellow-400 font-semibold"
                  : "text-white"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              <span>Blog</span>
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
