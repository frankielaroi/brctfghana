"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, Menu, X } from "lucide-react";

const REGISTER_URL = "https://brctf.africa/";
const DISCORD_URL = "https://discord.gg/CdcXNSmcNv";
const EMAIL = "info@brctfghana.com";

const SOCIALS = [
  { name: "X", href: "https://x.com/brctf" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/brctf/" },
  { name: "Discord", href: DISCORD_URL },
];

type NavItem = { name: string; href: string; external?: boolean };
type NavGroup = { name: string; href?: string; items?: NavItem[] };

const NAV: NavGroup[] = [
  {
    name: "About Us",
    items: [
      { name: "Our story", href: "/about" },
      { name: "Mission & values", href: "/about#mission" },
      { name: "Partners & sponsors", href: "/partners" },
    ],
  },
  {
    name: "What We Do",
    items: [
      { name: "Free training", href: "/training" },
      { name: "Girls in Cybersecurity", href: "/girls-in-cybersecurity" },
      { name: "brCTF 2026 competition", href: "/competition" },
    ],
  },
  {
    name: "Our Impact",
    items: [
      { name: "Hall of fame", href: "/previous-champions" },
      { name: "Gallery", href: "/gallery" },
    ],
  },
  {
    name: "Get Involved",
    items: [
      { name: "Join a free training", href: "/get-involved" },
      { name: "Volunteer & mentor", href: "/get-involved" },
      { name: "Partner with us", href: "/partners" },
      { name: "Join the community", href: DISCORD_URL, external: true },
      { name: "Register a team", href: REGISTER_URL, external: true },
    ],
  },
  { name: "Contact", href: "/contact" },
];

function ItemLink({ item, className, onNavigate }: { item: NavItem; className: string; onNavigate: () => void }) {
  const body = (
    <>
      {item.name}
      {item.external && <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />}
    </>
  );
  return item.external ? (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className={className} onClick={onNavigate}>
      {body}
    </a>
  ) : (
    <Link href={item.href} className={className} onClick={onNavigate}>
      {body}
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);

  const closeAll = () => {
    setOpenMenu(null);
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <nav ref={navRef} className="fixed top-0 left-0 right-0 z-[100] font-sans">
      {/* Utility bar */}
      <div className="hidden lg:block bg-brand-red text-white">
        <div className="max-w-[1320px] mx-auto h-[36px] px-[60px] flex items-center justify-between text-[13px]">
          <p className="font-medium">A Ghanaian NGO · Free technology training · Girls in Cybersecurity</p>
          <div className="flex items-center gap-6">
            <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 cursor-none transition-opacity duration-200 hover:opacity-75">
              <Mail className="w-3.5 h-3.5" />
              {EMAIL}
            </a>
            <span className="w-px h-4 bg-white/40"></span>
            {SOCIALS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium cursor-none transition-opacity duration-200 hover:opacity-75"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="bg-[#0A0A0B] border-b border-white/10">
        <div className="max-w-[1320px] mx-auto h-[72px] px-5 sm:px-8 lg:px-[60px] flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3 shrink-0 cursor-none hover:opacity-80 transition-opacity duration-200" onClick={closeAll}>
            <Image src="/brctf-logo.png" alt="brCTF home" width={100} height={50} className="object-contain h-[50px] w-auto" priority />
          </Link>

          <ul className="hidden lg:flex items-center list-none h-full" onMouseLeave={() => setOpenMenu(null)}>
            {NAV.map((group) => {
              if (!group.items) {
                return (
                  <li key={group.name} className="h-full flex items-center" onMouseEnter={() => setOpenMenu(null)}>
                    <Link
                      href={group.href!}
                      aria-current={pathname === group.href ? "page" : undefined}
                      className="inline-flex items-center h-[44px] px-4 text-[15px] font-medium text-white/80 cursor-none transition-colors duration-200 hover:text-white"
                    >
                      {group.name}
                    </Link>
                  </li>
                );
              }

              const isOpen = openMenu === group.name;
              return (
                <li key={group.name} className="relative h-full flex items-center" onMouseEnter={() => setOpenMenu(group.name)}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => setOpenMenu(isOpen ? null : group.name)}
                    className={`inline-flex items-center gap-1.5 h-[44px] px-4 text-[15px] font-medium cursor-none transition-colors duration-200 ${
                      isOpen ? "text-white" : "text-white/80 hover:text-white"
                    }`}
                  >
                    {group.name}
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                  </button>

                  {isOpen && (
                    <ul className="absolute top-full left-0 min-w-[240px] bg-white text-night border-t-[3px] border-brand-red shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] py-2 list-none animate-[dropIn_0.2s_ease-out]">
                      {group.items.map((item) => (
                        <li key={item.name}>
                          <ItemLink
                            item={item}
                            onNavigate={closeAll}
                            className="flex items-center justify-between gap-4 px-5 py-3 text-[15px] font-medium cursor-none transition-colors duration-200 hover:bg-fog hover:text-brand-red"
                          />
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>

          <Link
            href="/partners"
            className="hidden lg:inline-flex items-center gap-2 h-[46px] px-6 bg-brand-red text-white text-[15px] font-semibold shrink-0 cursor-none transition-colors duration-200 hover:bg-white hover:text-night"
          >
            Partner With Us
            <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            className="lg:hidden w-[44px] h-[44px] flex items-center justify-center text-white bg-white/10"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden max-h-[calc(100vh-72px)] overflow-y-auto bg-[#0A0A0B] border-b border-white/10 px-5 sm:px-8 pb-6">
          {NAV.map((group) => {
            if (!group.items) {
              return (
                <Link
                  key={group.name}
                  href={group.href!}
                  onClick={closeAll}
                  className="flex items-center h-[56px] border-b border-white/10 text-[17px] font-semibold text-white"
                >
                  {group.name}
                </Link>
              );
            }

            const isOpen = mobileSection === group.name;
            return (
              <div key={group.name} className="border-b border-white/10">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setMobileSection(isOpen ? null : group.name)}
                  className="w-full flex items-center justify-between h-[56px] text-[17px] font-semibold text-white"
                >
                  {group.name}
                  <ChevronDown className={`w-5 h-5 text-white/60 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && (
                  <ul className="pb-3 list-none">
                    {group.items.map((item) => (
                      <li key={item.name}>
                        <ItemLink
                          item={item}
                          onNavigate={closeAll}
                          className="flex items-center gap-2 h-[46px] pl-4 border-l-2 border-brand-red text-[15px] text-white/75"
                        />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}

          <Link
            href="/partners"
            onClick={closeAll}
            className="mt-6 flex items-center justify-center gap-2 h-[50px] bg-brand-red text-white text-[15px] font-semibold"
          >
            Partner With Us
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a href={`mailto:${EMAIL}`} className="mt-4 flex items-center justify-center gap-2 text-[14px] text-white/60">
            <Mail className="w-4 h-4" />
            {EMAIL}
          </a>
        </div>
      )}
    </nav>
  );
}
