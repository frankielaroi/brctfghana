"use client";

import { useState } from "react";
import Image from "next/image";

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
      "/events/2025/event-1.jpg",
      "/events/2025/event-2.jpg",
      "/events/2025/event-3.jpg",
      "/events/2025/event-4.jpg",
      "/events/2025/event-5.jpg",
      "/events/2025/event-6.jpg",
      "/events/2025/IMG_1259.jpg",
      "/events/2025/first.jpg",
      "/events/2025/second.jpg",
      "/events/2025/third.jpg",
      "https://vmduewscwfejlkfouqhn.supabase.co/storage/v1/object/public/testing/IMG_0596.jpg",
    ],
  },
  {
    year: "2026",
    items: Array.from({ length: 16 }, (_, i) => `/events/2026/event-${String(i + 1).padStart(2, "0")}.jpg`),
  },
];

export default function GalleryClient() {
  const [activeYear, setActiveYear] = useState(galleryByYear[galleryByYear.length - 1].year);

  const activeGallery = galleryByYear.find((yearBlock) => yearBlock.year === activeYear) ?? galleryByYear[0];

  return (
    <section className="px-8 lg:px-[60px] py-[80px] lg:py-[110px]">
      <div className="max-w-[1200px] mx-auto flex flex-col gap-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] font-semibold text-brand-red tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
              <span className="block w-8 h-[1px] bg-brand-red/50" />
              brCTF {activeGallery.year}
            </p>
            <h2 className="font-display text-[clamp(34px,4.6vw,56px)] font-extrabold tracking-[-.03em] leading-none">
              The {activeGallery.year} <em className="accent">edition.</em>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Choose a year">
            {galleryByYear.map((yearBlock) => {
              const isActive = yearBlock.year === activeYear;

              return (
                <button
                  key={yearBlock.year}
                  type="button"
                  onClick={() => setActiveYear(yearBlock.year)}
                  className={`h-[44px] rounded-full border px-5 font-mono text-[12px] font-semibold tracking-[0.16em] uppercase cursor-none transition-colors duration-200 ${
                    isActive
                      ? "border-brand-red bg-brand-red text-white"
                      : "border-line bg-paper text-ink2 hover:border-ink/40 hover:text-ink"
                  }`}
                  aria-pressed={isActive}
                >
                  {yearBlock.year}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {activeGallery.items.map((src, index) => (
            <div
              key={`${activeGallery.year}-${src}-${index}`}
              className={`group relative overflow-hidden rounded-2xl bg-ink ${index % 5 === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-[4/3]"}`}
            >
              <Image
                src={src}
                alt={`brCTF ${activeGallery.year}, photo ${index + 1}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                sizes="(max-width: 1024px) 50vw, 25vw"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
