import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/ngo/PageHero";
import Eyebrow from "@/components/ngo/Eyebrow";
import CtaBand from "@/components/ngo/CtaBand";
import RevealObserver from "@/components/ngo/RevealObserver";
import { CHAMPIONS_BY_YEAR, REGISTER_URL } from "@/lib/content";
import HeroPic from "@/public/events/2025/first.jpg";

export const metadata: Metadata = {
  title: "Hall of Fame",
  description: "Meet the podium teams from every edition of brCTF, Ghana's 24-hour Capture the Flag competition, from 2023 to 2025.",
};

export default function PreviousChampions() {
  return (
    <>
      <Navbar />
      <RevealObserver />

      <main className="bg-cream text-ink">
        <PageHero
          eyebrow="Hall of fame"
          title={<>The talent our community has <em className="accent !text-gold">raised.</em></>}
          intro="Every year, teams who qualified online and learned together stand on the stage together. These are the podium teams from every edition of brCTF."
          image={HeroPic}
        >
          <a href={REGISTER_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">Register for 2026 →</a>
        </PageHero>

        {CHAMPIONS_BY_YEAR.map((yearData, y) => (
          <section key={yearData.year} className={`px-8 lg:px-[60px] py-[72px] lg:py-[100px] ${y % 2 ? "bg-cream" : "bg-paper"}`}>
            <div className="max-w-[1200px] mx-auto">
              <div className="reveal mb-10 flex items-end justify-between gap-6">
                <div>
                  <Eyebrow>brCTF {yearData.year}</Eyebrow>
                  <h2 className="font-display text-[clamp(34px,4.6vw,56px)] font-extrabold tracking-[-.03em] leading-none">
                    The {yearData.year} <em className="accent">podium.</em>
                  </h2>
                </div>
                <p className="hidden sm:block font-serif italic text-[88px] text-brand-red/15 leading-none select-none">{yearData.year}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {yearData.winners.map((winner, i) => (
                  <div key={winner.title} className={`reveal ${i ? `reveal-delay-${i}` : ""} flex flex-col rounded-2xl overflow-hidden bg-paper border border-line`}>
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={winner.src}
                        alt={`brCTF ${yearData.year} ${winner.title}: ${winner.team}`}
                        fill
                        className="object-cover settle"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        loading="lazy"
                      />
                      <span className={`absolute top-4 left-4 rounded-full px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase ${i === 0 ? "bg-gold text-ink" : "bg-forest text-white"}`}>
                        {winner.title}
                      </span>
                    </div>
                    <div className="p-6">
                      <p className="font-display text-[28px] font-extrabold tracking-[-.02em] leading-tight break-words">{winner.team}</p>
                      <p className="font-mono text-[11px] text-ink2 tracking-[0.12em] uppercase mt-2">brCTF {yearData.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}

        <div className="pt-[80px] lg:pt-[110px]">
          <CtaBand
            title={<>Your team could be <em className="accent !text-gold">next.</em></>}
            text="Build a team of four and register for brCTF 2026. New to Capture the Flag? Start with our free cybersecurity training."
            primary={{ label: "Free Training", href: "/training" }}
            secondary={{ label: "Register a Team", href: REGISTER_URL, external: true }}
          />
        </div>
      </main>

      <Footer />
    </>
  );
}
