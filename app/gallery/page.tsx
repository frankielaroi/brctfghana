"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";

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
      ],
    },
    {
      year: "2024",
      items: [
        "/events/2024/event/P1014143.jpg",
        "/events/2024/event/P1014147.jpg",
        "/events/2024/event/P1014164.jpg",
        "/events/2024/event/P1014175.jpg",
        "/events/2024/event/P1014165.jpg",
        "/events/2024/event/P1014179.jpg",
        "/events/2024/event/P1014180.jpg",
        "/events/2024/event/P1014228.jpg",
        "/events/2024/event/P1014266.jpg",
        "/events/2024/event/P1014429.jpg",
      ],
    },
    {
      year: "2025",
      items: [
        "/events/2025/event-1.jpg",
        "/events/2025/event-2.jpg",
        "/events/2025/first.jpg",
        "/events/2025/second.jpg",
      ],
    },
  ];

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
            Take a look at the previous editions of brCTF. Moments of intense hacking, teamwork, and celebrations.
          </p>
        </section>

        {galleryByYear.map((yearBlock) => (
          <section key={yearBlock.year} className="px-8 lg:px-[60px] max-w-[1200px] mx-auto py-12 lg:py-16 border-t border-border/60 first:border-t-0">
            <div className="mb-8">
              <p className="font-mono text-[11px] font-semibold text-brand-red-light tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
                {yearBlock.year}
                <span className="block w-8 h-[1px] bg-brand-red/50" />
              </p>
              <h2 className="font-display text-[clamp(30px,4vw,48px)] font-extrabold tracking-[-.03em] leading-none">
                {yearBlock.year}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {yearBlock.items.map((src, index) => (
                <div
                  key={`${yearBlock.year}-${index}`}
                  className="aspect-[4/3] bg-surface border border-border rounded-xl transition-colors duration-300 hover:border-brand-red/30 relative overflow-hidden"
                >
                  <Image
                    src={src}
                    alt={`${yearBlock.year} brCTF gallery image ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>

      <Footer />
    </>
  );
}