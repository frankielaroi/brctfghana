import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Flag, Swords, FileSearch } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/ngo/PageHero";
import Eyebrow from "@/components/ngo/Eyebrow";
import CtaBand from "@/components/ngo/CtaBand";
import RevealObserver from "@/components/ngo/RevealObserver";
import { EVENT_DAYS, REGISTER_URL, TIMELINE } from "@/lib/content";
import HeroPic from "@/public/events/2025/event-3.jpg";
import CrowdPic from "@/public/events/2025/event-2.jpg";

export const metadata: Metadata = {
  title: "brCTF 2026 Competition",
  description:
    "brCTF 2026: The Black Star Edition. Three days of conference and a 24-hour Capture the Flag competition at Kobi's Event Centre, Accra, 22–24 October 2026.",
};

const FORMAT = [
  { icon: Flag, title: "Boot2Root", text: "Teams progress through complete attack paths, from initial foothold to privilege escalation, and submit flags for points." },
  { icon: Swords, title: "Red vs Blue", text: "Teams face each other: attackers score by compromising infrastructure, defenders claw points back with the logs that prove how." },
  { icon: FileSearch, title: "Forensics & mobile", text: "Teams decipher forensic artefacts and answer questions on what happened, earning points for every correct answer." },
];

const CATEGORIES = ["Web Security", "Reverse Engineering", "Digital Forensics", "Cryptography", "Network Security"];

export default function Competition() {
  return (
    <>
      <Navbar />
      <RevealObserver />

      <main className="bg-cream text-ink">
        <PageHero
          eyebrow="Our flagship event"
          title={<>brCTF 2026: The <em className="accent !text-gold">Black Star</em> Edition</>}
          intro="Three days in October, during National Cybersecurity Awareness Month: a cyber conference, a job fair, and a 24-hour live Capture the Flag at Kobi's Event Centre, Accra."
          image={HeroPic}
        >
          <a href={REGISTER_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">Register a Team →</a>
          <Link href="/previous-champions" className="btn-ghost !text-white/85 !border-white/30 hover:!border-white/70">Hall of Fame</Link>
        </PageHero>

        {/* THREE DAYS */}
        <section className="px-8 lg:px-[60px] py-[80px] lg:py-[120px] bg-paper">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div className="reveal">
              <Eyebrow>22–24 October 2026</Eyebrow>
              <h2 className="font-display text-[clamp(34px,4.6vw,56px)] font-extrabold tracking-[-.03em] leading-[1.02] mb-6">
                Three days. One <em className="accent">arena.</em>
              </h2>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 mb-9">
                {[
                  { term: "Venue", detail: "Kobi's Event Centre, Accra" },
                  { term: "Teams", detail: "Four members each" },
                  { term: "Qualifying", detail: "Online qualifiers" },
                  { term: "Open to", detail: "Students, professionals, enthusiasts" },
                ].map(({ term, detail }) => (
                  <div key={term} className="border-t border-line pt-3.5">
                    <dt className="font-mono text-[10px] font-semibold text-brand-red tracking-[0.16em] uppercase mb-1.5">{term}</dt>
                    <dd className="font-display text-[17px] font-bold tracking-[-.01em]">{detail}</dd>
                  </div>
                ))}
              </dl>
              <ol className="flex flex-col gap-3 list-none">
                {EVENT_DAYS.map(({ day, text }) => (
                  <li key={day} className="flex gap-4 bg-cream rounded-xl p-5 text-[15px] text-ink2 leading-[1.5]">
                    <span className="font-mono text-[10px] font-semibold text-white bg-forest rounded-full px-3 py-1 h-fit shrink-0 tracking-[0.12em] uppercase">{day}</span>
                    {text}
                  </li>
                ))}
              </ol>
            </div>
            <div className="reveal reveal-delay-1 relative aspect-[4/5] rounded-2xl overflow-hidden shadow-[0_30px_80px_-30px_rgba(23,19,15,0.45)]">
              <Image src={CrowdPic} alt="Participants at brCTF 2025." fill className="object-cover settle" sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
          </div>
        </section>

        {/* FORMAT */}
        <section className="px-8 lg:px-[60px] py-[80px] lg:py-[120px] bg-forest text-white">
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal mb-12">
              <Eyebrow onDark>How the competition works</Eyebrow>
              <h2 className="font-display text-[clamp(34px,4.6vw,56px)] font-extrabold tracking-[-.03em] leading-none">
                Twenty-four hours of <em className="accent !text-gold">real-world</em> challenges.
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
              {FORMAT.map(({ icon: Icon, title, text }, i) => (
                <div key={title} className={`reveal ${i ? `reveal-delay-${i}` : ""} bg-forest2 border border-white/10 rounded-2xl p-8`}>
                  <span className="w-[52px] h-[52px] rounded-full bg-white/10 text-gold flex items-center justify-center mb-7">
                    <Icon className="w-[22px] h-[22px]" />
                  </span>
                  <h3 className="font-display text-[22px] font-bold tracking-[-.02em] mb-3">{title}</h3>
                  <p className="text-[15px] text-white/70 leading-[1.65]">{text}</p>
                </div>
              ))}
            </div>
            <div className="reveal flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[11px] font-semibold text-gold tracking-[0.16em] uppercase mr-2">Challenge categories</span>
              {CATEGORIES.map((category) => (
                <span key={category} className="rounded-full border border-white/20 px-4 py-2 text-[14px] text-white/85">{category}</span>
              ))}
            </div>
          </div>
        </section>

        {/* EDITIONS */}
        <section className="px-8 lg:px-[60px] py-[80px] lg:py-[120px]">
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
              <div>
                <Eyebrow>Every edition</Eyebrow>
                <h2 className="font-display text-[clamp(34px,4.6vw,56px)] font-extrabold tracking-[-.03em] leading-none">
                  Four years of <em className="accent">breaking the code.</em>
                </h2>
              </div>
              <Link href="/gallery" className="font-mono text-[12px] font-semibold text-brand-red tracking-[0.12em] uppercase border-b border-brand-red/50 pb-1.5 self-start sm:self-auto cursor-none hover:text-ink">
                See the gallery →
              </Link>
            </div>
            <ol className="list-none border-t border-ink/15">
              {TIMELINE.map(({ year, title, text }, i) => (
                <li key={year} className={`reveal ${i ? `reveal-delay-${i}` : ""} grid grid-cols-[auto_1fr] lg:grid-cols-[160px_360px_1fr] gap-x-6 gap-y-2 items-baseline border-b border-ink/15 py-7`}>
                  <span className="font-serif italic text-[44px] text-brand-red leading-none">{year}</span>
                  <h3 className="font-display text-[21px] font-bold tracking-[-.02em] leading-[1.2]">{title}</h3>
                  <p className="col-span-2 lg:col-span-1 text-[15px] text-ink2 leading-[1.65]">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <CtaBand
          title={<>Build your team. Claim your <em className="accent !text-gold">flag.</em></>}
          text="Registration runs through the brCTF competition platform. New to Capture the Flag? Our free cybersecurity training is the place to start."
          primary={{ label: "Free Cybersecurity Training", href: "/training" }}
          secondary={{ label: "Register a Team", href: REGISTER_URL, external: true }}
        />
      </main>

      <Footer />
    </>
  );
}
