import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/ngo/PageHero";
import Eyebrow from "@/components/ngo/Eyebrow";
import CtaBand from "@/components/ngo/CtaBand";
import RevealObserver from "@/components/ngo/RevealObserver";
import { PARTNER_BENEFITS, PARTNER_GROUPS, PARTNERSHIP_TYPES, EMAIL, SPONSORS } from "@/lib/content";
import HeroPic from "@/public/events/2025/event-6.jpg";

export const metadata: Metadata = {
  title: "Partners & Sponsors",
  description:
    "The organisations that stand with brCTF, and how your organisation can fund free training, back Girls in Cybersecurity, and partner on brCTF 2026.",
};

export default function Partners() {
  return (
    <>
      <Navbar />
      <RevealObserver />

      <main className="bg-cream text-ink">
        <PageHero
          eyebrow="Partners & sponsors"
          title={<>Stand with Ghana&apos;s next generation of <em className="accent !text-gold">defenders.</em></>}
          intro="Our partners make free training possible, put girls in classrooms and on stage, and bring brCTF to life every October. Join the organisations already standing with us."
          image={HeroPic}
        >
          <Link href="/get-involved" className="btn-primary">Become a Partner →</Link>
          <a href={`mailto:${EMAIL}`} className="btn-ghost !text-white/85 !border-white/30 hover:!border-white/70">{EMAIL}</a>
        </PageHero>

        {/* LOGO WALL */}
        <section className="px-8 lg:px-[60px] py-[80px] lg:py-[110px] bg-paper">
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal mb-10">
              <Eyebrow>Standing with us</Eyebrow>
              <h2 className="font-display text-[clamp(32px,4.4vw,52px)] font-extrabold tracking-[-.03em] leading-none">
                Backed by <em className="accent">the best.</em>
              </h2>
            </div>
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 list-none mb-14">
              {SPONSORS.map((sponsor, i) => (
                <li key={sponsor.name} className={`reveal ${i % 4 ? `reveal-delay-${i % 4}` : ""}`}>
                  <a
                    href={sponsor.href !== "#" ? sponsor.href : undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-3 h-[150px] rounded-2xl bg-[#0A0A0B] border border-white/5 px-5 transition-colors duration-200 hover:border-brand-red/50"
                  >
                    {sponsor.logoSrc ? (
                      <span className="relative w-full h-[64px]">
                        <Image src={sponsor.logoSrc} alt={`${sponsor.name} logo`} fill className="object-contain" sizes="220px" unoptimized />
                      </span>
                    ) : (
                      <span className="font-display text-[26px] font-extrabold tracking-[-.02em] text-white">{sponsor.name}</span>
                    )}
                    <span className="font-mono text-[10px] text-white/60 tracking-[0.12em] uppercase text-center">{sponsor.name}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PARTNER_GROUPS.map(({ role, names }, i) => (
                <div key={role} className={`reveal ${i ? `reveal-delay-${i}` : ""} bg-cream rounded-2xl p-7`}>
                  <p className="font-mono text-[10px] font-semibold text-brand-red tracking-[0.18em] uppercase mb-4">{role} · 2025</p>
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

        {/* WHY PARTNER */}
        <section className="px-8 lg:px-[60px] py-[80px] lg:py-[120px] bg-forest text-white">
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal mb-12">
              <Eyebrow onDark>Why partner with brCTF</Eyebrow>
              <h2 className="font-display text-[clamp(34px,4.6vw,56px)] font-extrabold tracking-[-.03em] leading-none">
                Impact you can <em className="accent !text-gold">see.</em>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {PARTNER_BENEFITS.map(({ title, text }, i) => (
                <div key={title} className={`reveal ${i ? `reveal-delay-${Math.min(i, 4)}` : ""} rounded-2xl p-7 ${i === 0 ? "bg-gold text-ink" : "bg-forest2 border border-white/10"}`}>
                  <p className={`font-serif italic text-[40px] leading-none mb-5 ${i === 0 ? "text-ink/60" : "text-gold"}`}>0{i + 1}</p>
                  <h3 className="font-display text-[19px] font-bold tracking-[-.02em] mb-2.5">{title}</h3>
                  <p className={`text-[14px] leading-[1.6] ${i === 0 ? "text-ink/80" : "text-white/70"}`}>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WAYS TO PARTNER */}
        <section className="px-8 lg:px-[60px] py-[80px] lg:py-[120px]">
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal mb-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7">
                <Eyebrow>Ways to partner</Eyebrow>
                <h2 className="font-display text-[clamp(34px,4.6vw,56px)] font-extrabold tracking-[-.03em] leading-none">
                  Every kind of support <em className="accent">counts.</em>
                </h2>
              </div>
              <p className="lg:col-span-5 text-[17px] text-ink2 leading-[1.7]">
                Sponsorship tiers are available for brCTF 2026. Write to us and we will share our partnership proposal.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {PARTNERSHIP_TYPES.map(({ title, text }, i) => (
                <div key={title} className={`reveal ${i % 3 ? `reveal-delay-${i % 3}` : ""} bg-paper border border-line rounded-2xl p-7 border-l-[3px] border-l-brand-red`}>
                  <h3 className="font-display text-[20px] font-bold tracking-[-.02em] mb-2.5">{title}</h3>
                  <p className="text-[15px] text-ink2 leading-[1.6]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CtaBand
          title={<>Let&apos;s build Ghana&apos;s digital future <em className="accent !text-gold">together.</em></>}
          text="Tell us how your organisation would like to help and we will send our partnership proposal for brCTF 2026."
          primary={{ label: "Start the Conversation", href: "/get-involved" }}
          secondary={{ label: "Email Us", href: `mailto:${EMAIL}`, external: true }}
        />
      </main>

      <Footer />
    </>
  );
}
