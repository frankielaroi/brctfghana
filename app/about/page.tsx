import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Sponsors from "@/components/sponsors";
import PageHero from "@/components/ngo/PageHero";
import Eyebrow from "@/components/ngo/Eyebrow";
import CtaBand from "@/components/ngo/CtaBand";
import RevealObserver from "@/components/ngo/RevealObserver";
import { MISSION, VISION, OBJECTIVES, VALUES, TIMELINE, PARTNER_GROUPS } from "@/lib/content";
import HeroPic from "@/public/events/2025/event-1.jpg";
import StoryPic from "@/public/JCE_9025.jpg";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "brCTF is a Ghanaian NGO offering free, hands-on technology and cybersecurity training, with girls and young women at the heart of its mission. Learn our story, mission, and values.",
};

export default function About() {
  return (
    <>
      <Navbar />
      <RevealObserver />

      <main className="bg-cream text-ink">
        <PageHero
          eyebrow="About brCTF"
          title={<>Building Ghana&apos;s digital future, <em className="accent !text-gold">together.</em></>}
          intro="brCTF (Break the Code: Capture the Flag) is a Ghanaian NGO that identifies, trains, and empowers the next generation of technology and cybersecurity talent, with free, hands-on training and girls and young women at the heart of everything we do."
          image={HeroPic}
          imagePosition="object-top"
        />

        {/* WHY WE EXIST */}
        <section className="px-8 lg:px-[60px] py-[80px] lg:py-[120px] bg-paper">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="reveal">
              <Eyebrow>Why we exist</Eyebrow>
              <h2 className="font-display text-[clamp(34px,4.6vw,56px)] font-extrabold tracking-[-.03em] leading-[1.02] mb-6">
                Talent is everywhere. <em className="accent">Opportunity</em> is not.
              </h2>
              <div className="flex flex-col gap-5 text-[17px] text-ink2 leading-[1.7]">
                <p>
                  As Ghana&apos;s digital landscape expands, the demand for skilled technology and cybersecurity professionals keeps growing. Yet traditional learning paths often emphasise theory, leaving capable young people without real, hands-on experience.
                </p>
                <p>
                  brCTF was established to close that gap: an environment where people can apply what they know, solve realistic challenges, and build the practical skills modern careers demand. Today every one of our training programmes is free, so cost never decides who gets to learn.
                </p>
              </div>
            </div>
            <div className="reveal reveal-delay-1 relative aspect-[4/3] rounded-2xl overflow-hidden shadow-[0_30px_80px_-30px_rgba(23,19,15,0.45)]">
              <Image
                src={StoryPic}
                alt="brCTF organisers helping attendees at the registration desk."
                fill
                className="object-cover settle"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>

        {/* TIMELINE */}
        <section id="story" className="px-8 lg:px-[60px] py-[80px] lg:py-[120px] scroll-mt-[72px] lg:scroll-mt-[108px]">
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal mb-12 lg:mb-16">
              <Eyebrow>Our story</Eyebrow>
              <h2 className="font-display text-[clamp(34px,4.6vw,56px)] font-extrabold tracking-[-.03em] leading-none">
                From a competition to a <em className="accent">movement.</em>
              </h2>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 list-none">
              {TIMELINE.map(({ year, title, text }, i) => {
                const last = i === TIMELINE.length - 1;
                return (
                  <li key={year} className={`reveal ${i ? `reveal-delay-${i}` : ""} rounded-2xl p-7 ${last ? "bg-forest text-white" : "bg-paper border border-line"}`}>
                    <p className={`font-serif italic text-[48px] leading-none mb-5 ${last ? "text-gold" : "text-brand-red"}`}>{year}</p>
                    <h3 className="font-display text-[20px] font-bold tracking-[-.02em] leading-[1.2] mb-3">{title}</h3>
                    <p className={`text-[15px] leading-[1.65] ${last ? "text-white/75" : "text-ink2"}`}>{text}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* MISSION, VISION, VALUES */}
        <section id="mission" className="px-8 lg:px-[60px] py-[80px] lg:py-[120px] bg-paper scroll-mt-[72px] lg:scroll-mt-[108px]">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-16">
              <div className="reveal bg-forest text-white rounded-2xl p-9 sm:p-11">
                <p className="font-mono text-[11px] font-semibold text-gold tracking-[0.18em] uppercase mb-5">Our mission</p>
                <p className="font-serif italic text-[26px] sm:text-[30px] leading-[1.3]">{MISSION}</p>
              </div>
              <div className="reveal reveal-delay-1 bg-cream rounded-2xl p-9 sm:p-11">
                <p className="font-mono text-[11px] font-semibold text-brand-red tracking-[0.18em] uppercase mb-5">Our vision</p>
                <p className="font-serif italic text-[26px] sm:text-[30px] leading-[1.3]">{VISION}</p>
              </div>
            </div>

            <div className="reveal mb-10">
              <Eyebrow>Our values</Eyebrow>
              <h2 className="font-display text-[clamp(32px,4vw,48px)] font-extrabold tracking-[-.03em] leading-none">
                What we <em className="accent">believe.</em>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {VALUES.map(({ name, text }, i) => (
                <div key={name} className={`reveal ${i ? `reveal-delay-${Math.min(i, 4)}` : ""} bg-cream rounded-2xl p-6 border-t-[3px] border-brand-red`}>
                  <h3 className="font-display text-[19px] font-bold tracking-[-.01em] mb-2">{name}</h3>
                  <p className="text-[14px] text-ink2 leading-[1.6]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* OBJECTIVES */}
        <section className="px-8 lg:px-[60px] py-[80px] lg:py-[120px] bg-forest text-white">
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal mb-12">
              <Eyebrow onDark>What we stand for</Eyebrow>
              <h2 className="font-display text-[clamp(34px,4.6vw,56px)] font-extrabold tracking-[-.03em] leading-none">
                Our core <em className="accent !text-gold">objectives</em>
              </h2>
            </div>
            <ol className="list-none border-t border-white/15">
              {OBJECTIVES.map(({ title, text }, i) => (
                <li key={title} className={`reveal ${i ? `reveal-delay-${Math.min(i, 4)}` : ""} grid grid-cols-[auto_1fr] lg:grid-cols-[120px_280px_1fr] gap-x-6 gap-y-2 items-baseline border-b border-white/15 py-7`}>
                  <span className="font-serif italic text-[40px] text-gold leading-none">0{i + 1}</span>
                  <h3 className="font-display text-[22px] font-bold tracking-[-.02em]">{title}</h3>
                  <p className="col-span-2 lg:col-span-1 text-[16px] text-white/75 leading-[1.6]">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* WHO STANDS WITH US */}
        <section className="px-8 lg:px-[60px] py-[80px] lg:py-[120px]">
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal mb-12 max-w-[760px]">
              <Eyebrow>Who stands with us</Eyebrow>
              <h2 className="font-display text-[clamp(34px,4.6vw,56px)] font-extrabold tracking-[-.03em] leading-[1.02] mb-5">
                No one does this <em className="accent">alone.</em>
              </h2>
              <p className="text-[17px] text-ink2 leading-[1.7]">
                brCTF was launched by the brCTF Organising Committee, in collaboration with academia and industry contributors across Ghana&apos;s cyber ecosystem. These are the organisations that stood with us at brCTF 2025.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PARTNER_GROUPS.map(({ role, names }, i) => (
                <div key={role} className={`reveal ${i ? `reveal-delay-${i}` : ""} bg-paper border border-line rounded-2xl p-7`}>
                  <p className="font-mono text-[10px] font-semibold text-brand-red tracking-[0.18em] uppercase mb-4">{role}</p>
                  <ul className="flex flex-col gap-2 list-none">
                    {names.map((name) => (
                      <li key={name} className="font-display text-[17px] font-bold tracking-[-.01em] leading-[1.3]">{name}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CtaBand
          title={<>Help us open more <em className="accent !text-gold">doors.</em></>}
          text="Every free training place, every mentor, and every partner brings another young Ghanaian, and especially another girl, into technology."
          primary={{ label: "Get Involved", href: "/get-involved" }}
          secondary={{ label: "Become a Partner", href: "/partners" }}
        />
      </main>

      <Sponsors />
      <Footer />
    </>
  );
}
