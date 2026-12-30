"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Blog", href: "/blog" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="absolute top-0 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-[920px]">
      <nav className="h-[52px] md:h-[56px] rounded-b-[20px] bg-[#3E6291]/90 backdrop-blur-sm px-5 md:px-8 flex items-center justify-between shadow-md">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image
            src="/images/logo.png"
            alt="SkillKwiz logo"
            width={32}
            height={32}
            className="w-7 h-7 md:w-8 md:h-8 object-contain"
          />
          <span className="text-white font-bold text-base md:text-lg tracking-tight whitespace-nowrap">
            SkillKwiz
          </span>
        </Link>

        <ul className="flex items-center gap-4 md:gap-6">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`text-sm md:text-[15px] font-medium transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-0 ${
                    isActive
                      ? "text-[#E9D28A] border-b-2 border-[#E9D28A] pb-0.5"
                      : "text-white/95 hover:text-white"
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}

export default SiteHeader;
