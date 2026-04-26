"use client";

import { useEffect } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// HERO IMAGE
import Pic from "@/public/events/2025/IMG_1259.jpg";

// 2025
import First2025 from "@/public/events/2025/first.jpg";
import Second2025 from "@/public/events/2025/second.jpg";
import Third2025 from "@/public/events/2025/third.jpg";

// 2024
import First2024 from "@/public/events/2024/first.jpg";
import Second2024 from "@/public/events/2024/second.jpg";
import Third2024 from "@/public/events/2024/third.jpg";

// 2023
import First2023 from "@/public/events/2023/first.jpg";
import Second2023 from "@/public/events/2023/second.jpg";
import Third2023 from "@/public/events/2023/third.jpg";

export default function AboutUs() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const podiumData = [
    {
      year: "2025",
      winners: [
        { title: "First Place", src: First2025 },
        { title: "Second Place", src: Second2025 },
        { title: "Third Place", src: Third2025 },
      ],
    },
    {
      year: "2024",
      winners: [
        { title: "First Place", src: First2024 },
        { title: "Second Place", src: Second2024 },
        { title: "Third Place", src: Third2024 },
      ],
    },
    {
      year: "2023",
      winners: [
        { title: "First Place", src: First2023 },
        { title: "Second Place", src: Second2023 },
        { title: "Third Place", src: Third2023 },
      ],
    },
  ];

  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-[140px] pb-[80px]">
        {/* HERO */}
        <section className="px-8 lg:px-[60px] max-w-[1200px] mx-auto min-h-[50vh] flex flex-col justify-center relative overflow-hidden mb-16">
          <div className="hero-glow"></div>

          <div className="font-mono text-[11px] font-semibold text-brand-red-light tracking-[0.2em] uppercase mb-7 opacity-0 animate-[fadeUp_0.8s_0.2s_forwards]">
            About brCTF
            <span className="text-muted mx-2">·</span>
            Ghana&apos;s Premiere Event
          </div>

          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
            <div className="flex-1">
              <h1 className="font-display text-[clamp(44px,8vw,80px)] font-extrabold leading-[0.95] tracking-[-.04em] mb-6 opacity-0 animate-[fadeUp_0.8s_0.4s_forwards]">
                Forging the digital{" "}
                <span className="text-brand-red">defenders</span> of tomorrow.
              </h1>

              <p className="text-[18px] font-light text-muted2 max-w-[640px] leading-[1.6] mb-12 opacity-0 animate-[fadeUp_0.8s_0.6s_forwards]">
                We are the lodestar of Ghana&apos;s digital sovereignty. What
                started as a bold idea in 2023 has grown into a community of
                ethical hackers and developers.
              </p>
            </div>

            <div className="flex-1 w-full aspect-video bg-surface border border-border rounded-2xl relative overflow-hidden opacity-0 animate-[fadeUp_0.8s_0.8s_forwards]">
              <Image
                src={Pic}
                alt="CTF event"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
            </div>
          </div>
        </section>

        {/* PODIUM SECTION */}
        <section className="px-8 lg:px-[60px] py-[80px] bg-surface border-t border-border">
          <div className="max-w-[1200px] mx-auto">
            {podiumData.map((yearData) => (
              <div key={yearData.year} className="mb-20">
                {/* HEADER */}
                <div className="reveal mb-10">
                  <p className="font-mono text-[11px] text-brand-red-light tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
                    {yearData.year} Podium
                    <span className="block w-8 h-[1px] bg-brand-red/50"></span>
                  </p>

                  <h2 className="font-display text-[clamp(32px,5vw,50px)] font-extrabold tracking-[-.03em] leading-none">
                    Top performers of {yearData.year}
                  </h2>
                </div>

                {/* CARDS */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {yearData.winners.map((winner, index) => (
                    <div
                      key={winner.title}
                      className={`bg-black border border-border rounded-xl overflow-hidden hover:border-brand-red/30 transition-all duration-300 reveal ${index === 1
                          ? "reveal-delay-1"
                          : index === 2
                            ? "reveal-delay-2"
                            : ""
                        }`}
                    >
                      <div className="relative aspect-[4/3]">
                        <Image
                          src={winner.src}
                          alt={`${yearData.year} ${winner.title}`}
                          fill
                          className="object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                        <div className="absolute top-4 left-4 rounded-full bg-black/70 px-3 py-1 font-mono text-[10px] uppercase text-white">
                          {winner.title}
                        </div>
                      </div>

                      <div className="p-6">
                        <p className="font-display text-[22px] font-bold">
                          {winner.title}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}