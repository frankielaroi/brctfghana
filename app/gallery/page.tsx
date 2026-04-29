"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

export default function Gallery() {
  const galleryByYear = [
    {
      year: "2023",
      items: [
        "/events/2023/event/C0134T01.jpg",
        "/events/2023/event/C0147T01.jpg",
        "/events/2023/event/C0158T01.jpg",
        "/events/2023/event/C0204T01.jpg",
        "/events/2023/event/IMG_7179.jpg",
        "/events/2023/event/JAD01534.jpg",
        "/events/2023/event/JAD01535.jpg",
        "/events/2023/event/JAD01550.jpg",
        "/events/2023/event/JAD01565.jpg",
        "/events/2023/event/JAD01690.jpg",
        "/events/2023/event/IMG_7110.jpg",
        "/events/2023/event/JAD01552.jpg",
      ],
    },
    {
      year: "2024",
      items: [
        "/events/2024/event/P1014444.jpg",
        "/events/2024/event/P1014147.jpg",
        "/events/2024/event/P1014164.jpg",
        "/events/2024/event/P1014175.jpg",
        "/events/2024/event/P1014342.jpg",
        "/events/2024/event/P1014165.jpg",
        "/events/2024/event/P1014228.jpg",
        "/events/2024/event/P1014266.jpg",
        "/events/2024/event/P1014429.jpg",
        "/events/2024/event/P1014200.jpg",
        "/events/2024/event/P1014332.jpg",
        "/events/2024/event/P1014444.jpg",
      ],
    },
    {
      year: "2025",
      items: [
        "https://vmduewscwfejlkfouqhn.supabase.co/storage/v1/object/public/testing/IMG_0812.jpg",
        "https://vmduewscwfejlkfouqhn.supabase.co/storage/v1/object/public/testing/IMG_1096.jpg",
        "/events/2025/event/IMG_1245.jpg",
        "/events/2025/event-1.jpg",
        "/events/2025/event-2.jpg",
        "/events/2025/first.jpg",
        "/events/2025/second.jpg",
        "/events/2025/event/IMG_0596.jpg",
        "/events/2025/event/IMG_0647.jpg",
        "https://vmduewscwfejlkfouqhn.supabase.co/storage/v1/object/public/testing/IMG_1245.jpg",
        "https://vmduewscwfejlkfouqhn.supabase.co/storage/v1/object/public/testing/IMG_6972.jpg",
        "https://vmduewscwfejlkfouqhn.supabase.co/storage/v1/object/public/testing/IMG_7041.jpg",
        "https://vmduewscwfejlkfouqhn.supabase.co/storage/v1/object/public/testing/IMG_7104.jpg",
        "https://vmduewscwfejlkfouqhn.supabase.co/storage/v1/object/public/testing/IMG_7207.jpg",
        "https://vmduewscwfejlkfouqhn.supabase.co/storage/v1/object/public/testing/IMG_7257.jpg",
      ],
    },
  ];

  const [activeYear, setActiveYear] = useState(galleryByYear[galleryByYear.length - 1].year);

  const activeGallery = galleryByYear.find((yearBlock) => yearBlock.year === activeYear) ?? galleryByYear[0];

  return (
    <>
      <Navbar />
      
      <main className="min-h-screen pt-[140px] pb-[80px]">
        <section className="px-8 lg:px-[60px] max-w-[1200px] mx-auto mb-16">
          <div className="font-mono text-[11px] font-semibold text-brand-red-light tracking-[0.2em] uppercase mb-7">
            Past Events
          </div>
          <h1 className="font-display text-[clamp(44px,8vw,80px)] lg:text-[clamp(56px,6vw,80px)] font-extrabold leading-[0.95] tracking-[-.04em] mb-6">
            Our <span className="text-brand-red">Gallery</span>.
          </h1>
          <p className="text-[18px] font-light text-muted2 max-w-[640px] leading-[1.6]">
            Take a look at the previous editions of brCTF. Moments of intense
            hacking, teamwork, and celebrations.
          </p>
          <Link
            href="/previous-champions"
            className="inline-flex mt-7 font-mono text-[12px] font-semibold text-white bg-brand-red px-5 py-2.5 rounded-md no-underline tracking-[0.05em] transition-all duration-200 hover:bg-[#a50d25] hover:-translate-y-[1px]"
          >
            View Previous Champions →
          </Link>
        </section>

        <section className="px-8 lg:px-[60px] max-w-[1200px] mx-auto py-12 lg:py-16 border-t border-border/60">
          <div className="flex flex-col gap-8">
            <div className="flex flex-wrap items-center gap-3">
              {galleryByYear.map((yearBlock) => {
                const isActive = yearBlock.year === activeYear;

                return (
                  <button
                    key={yearBlock.year}
                    type="button"
                    onClick={() => setActiveYear(yearBlock.year)}
                    className={`rounded-full border px-4 py-2 font-mono text-[11px] tracking-[0.2em] uppercase transition-all duration-200 ${
                      isActive
                        ? "border-brand-red bg-brand-red text-white"
                        : "border-border bg-black text-muted2 hover:border-brand-red/30 hover:text-white"
                    }`}
                    aria-pressed={isActive}
                  >
                    {yearBlock.year}
                  </button>
                );
              })}
            </div>

            <div className="mb-2">
              <p className="font-mono text-[11px] font-semibold text-brand-red-light tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
                {activeGallery.year}
                <span className="block w-8 h-[1px] bg-brand-red/50" />
              </p>
              <h2 className="font-display text-[clamp(30px,4vw,48px)] font-extrabold tracking-[-.03em] leading-none">
                {activeGallery.year}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {activeGallery.items.map((src, index) => (
                <div
                  key={`${activeGallery.year}-${index}`}
                  className="aspect-[4/3] bg-surface border border-border rounded-xl relative overflow-hidden transition-all duration-300 will-change-transform hover:border-brand-red/30 hover:z-30 hover:scale-[1.28]"
                >
                  <Image
                    src={src}
                    alt={`${activeGallery.year} brCTF gallery image ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}