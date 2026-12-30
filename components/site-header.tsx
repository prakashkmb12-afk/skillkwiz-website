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
      <nav className="h-[74px] md:h-[84px] rounded-b-[28px] bg-[#3E6291]/90 backdrop-blur-sm px-6 md:px-12 flex items-center justify-between shadow-md">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <Image
            src="/images/logo.png"
            alt="SkillKwiz logo"
            width={40}
            height={40}
            className="w-9 h-9 md:w-10 md:h-10 object-contain"
          />
          <span className="text-white font-bold text-lg md:text-xl tracking-tight whitespace-nowrap">
            SkillKwiz
          </span>
        </Link>

        <ul className="flex items-center gap-5 md:gap-8">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`text-sm md:text-[18px] font-medium transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-0 ${
                    isActive
                      ? "text-[#E9D28A] border-b-2 border-[#E9D28A] pb-1"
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
