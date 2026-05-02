import type { Metadata } from 'next';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";

export const metadata: Metadata = {
  title: 'Previous Champions | brCTF Capture The Flag Winners',
  description: 'Meet the champions of brCTF. See the winning teams from previous cybersecurity competitions in Ghana. Celebrate the cyber talent that captured the flag.',
  keywords: 'brCTF champions, CTF winners, cybersecurity competition winners, Ghana cyber talent',
};

export default function PreviousChampions() {
  const championsByYear = [
    {
      year: "2025",
      winners: [
        {
          title: "First Place",
          team: "REBIRTH",
          src: "/events/2025/first.jpg",
        },
        {
          title: "Second Place",
          team: "Team Kruskal99",
          src: "/events/2025/second.jpg",
        },
        {
          title: "Third Place",
          team: "UNS33N",
          src: "/events/2025/third.jpg",
        },
      ],
    },
    {
      year: "2024",
      winners: [
        {
          title: "First Place",
          team: "sh3ll_sh0ck3rs",
          src: "/events/2024/first.jpg",
        },
        {
          title: "Second Place",
          team: "Team Shadow Stack",
          src: "/events/2024/second.jpg",
        },
        {
          title: "Third Place",
          team: "REBIRTH",
          src: "/events/2024/third.jpg",
        },
      ],
    },
    {
      year: "2023",
      winners: [
        {
          title: "First Place",
          team: "MidKnyt",
          src: "/events/2023/first.jpg",
        },
        {
          title: "Second Place",
          team: "L4ZI3&T",
          src: "/events/2023/second.jpg",
        },
        {
          title: "Third Place",
          team: "R0gu3",
          src: "/events/2023/third.jpg",
        },
      ],
    },
  ];

  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-[140px] pb-[80px]">
        <section className="px-8 lg:px-[60px] max-w-[1200px] mx-auto mb-16">
          <div className="font-mono text-[11px] font-semibold text-brand-red-light tracking-[0.2em] uppercase mb-7">
            Hall of Fame
          </div>
          <h1 className="font-display text-[clamp(44px,8vw,80px)] lg:text-[clamp(56px,6vw,80px)] font-extrabold leading-[0.95] tracking-[-.04em] mb-6">
            Previous <span className="text-brand-red">Champions</span>.
          </h1>
          <p className="text-[18px] font-light text-muted2 max-w-[700px] leading-[1.6]">
            Meet the podium teams from each edition of brCTF and celebrate the
            competitors who rose to the top.
          </p>
        </section>

        <section className="px-8 lg:px-[60px] py-[80px] bg-surface border-t border-border">
          <div className="max-w-[1200px] mx-auto">
            {championsByYear.map((yearData) => (
              <div key={yearData.year} className="mb-20">
                <div className="mb-10">
                  <p className="font-mono text-[11px] text-brand-red-light tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
                    {yearData.year} Champions
                    <span className="block w-8 h-[1px] bg-brand-red/50"></span>
                  </p>

                  <h2 className="font-display text-[clamp(30px,4vw,46px)] font-extrabold tracking-[-.03em] leading-none">
                    Podium Teams of {yearData.year}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {yearData.winners.map((winner) => (
                    <div
                      key={`${yearData.year}-${winner.title}`}
                      className="bg-black border border-border rounded-xl overflow-hidden hover:border-brand-red/30 transition-colors duration-300"
                    >
                      <div className="relative aspect-[4/3]">
                        <Image
                          src={winner.src}
                          alt={`${yearData.year} ${winner.title} - ${winner.team}`}
                          fill
                          className="object-cover"
                          loading="lazy"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                        <div className="absolute top-4 left-4 rounded-full bg-black/70 px-3 py-1 font-mono text-[10px] uppercase text-white">
                          {winner.title}
                        </div>
                      </div>

                      <div className="p-6">
                        <p className="font-display text-[22px] font-bold mb-1">
                          {winner.title}
                        </p>
                        <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-brand-red-light">
                          {winner.team} {winner.title === "First Place" ? "🥇" : winner.title === "Second Place" ? "🥈" : "🥉"}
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
