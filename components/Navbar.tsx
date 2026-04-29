"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Gallery", href: "/gallery" },
    { name: "Previous Champions", href: "/previous-champions" },
    { name: "Contact Us", href: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] px-8 lg:px-[60px] h-[82px] flex items-center justify-between border-b border-transparent transition-all duration-300 ${
        isScrolled
          ? "bg-[#0A0A0B]/85 border-[rgba(255,255,255,0.07)] backdrop-blur-[20px]"
          : ""
      }`}
    >
      <Link href="/" className="flex items-center gap-3 no-underline text-white relative h-[62px] w-auto pt-1 cursor-none hover:opacity-80 transition-opacity">
        <Image src="/brctf-logo.png" alt="brCTF Logo" width={120} height={60} className=" object-contain" priority />
        {/* <span className="hidden xl:inline font-mono text-[11px] tracking-[0.09em] uppercase text-muted2">
          brCTF - Where Cyber Talent Competes
        </span> */}
      </Link>

      <ul className="hidden lg:flex items-center gap-9 list-none">
        {navLinks.map((link) => (
          <li key={link.name}>
            <Link
              href={link.href}
              className="font-body text-sm font-normal text-muted2 tracking-[0.01em] nav-link-hover"
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>

      <Link
        href="/contact"
        className="hidden lg:inline-flex font-mono text-[12px] font-semibold text-white bg-brand-red px-5 py-2.5 rounded-md no-underline tracking-[0.05em] transition-all duration-200 cursor-none hover:bg-[#a50d25] hover:-translate-y-[1px]"
      >
        Contact →
      </Link>

      <div
        className="lg:hidden flex flex-col gap-[5px] cursor-pointer p-1"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <span className="w-[22px] h-[1.5px] bg-white transition-all duration-300"></span>
        <span className="w-[22px] h-[1.5px] bg-white transition-all duration-300"></span>
        <span className="w-[22px] h-[1.5px] bg-white transition-all duration-300"></span>
      </div>

      {isMobileMenuOpen && (
        <ul className="absolute top-[82px] left-0 right-0 bg-surface px-8 py-6 border-b border-[rgba(255,255,255,0.07)] flex flex-col gap-5 lg:hidden shadow-xl z-[99]">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className="font-body text-base font-normal text-muted2 tracking-[0.01em] nav-link-hover"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}