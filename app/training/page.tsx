import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, Check, ClipboardList, Users, Wrench, Briefcase } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/ngo/PageHero";
import Eyebrow from "@/components/ngo/Eyebrow";
import CtaBand from "@/components/ngo/CtaBand";
import RevealObserver from "@/components/ngo/RevealObserver";
import { TRAININGS } from "@/lib/content";
import HeroPic from "@/public/events/2025/event-4.jpg";

export const metadata: Metadata = {
  title: "Free Training",
  description:
    "Free, hands-on training from brCTF: computer training, CCTV installation, biometric devices, vehicle tracking, satellite installation, drone piloting, and cybersecurity.",
};

const STEPS = [
  { icon: ClipboardList, title: "Register your interest", text: "Tell us which programme you want to join. It takes two minutes and costs nothing." },
  { icon: Users, title: "Join the next cohort", text: "We contact you as soon as a cohort opens, with the dates, venue, and anything you need to bring." },
  { icon: Wrench, title: "Learn hands-on", text: "Real devices, real tools, and real practice, guided by experienced practitioners." },
  { icon: Briefcase, title: "Put your skills to work", text: "Start a service, land a job, or keep learning. Our community stays with you after the last session." },
];

const FAQ = [
  { q: "Is the training really free?", a: "Yes. Every brCTF training programme is free of charge for learners." },
  { q: "Who can apply?", a: "Anyone who wants to learn. Girls and young women are especially encouraged to apply, as Girls in Cybersecurity is our core mission." },
  { q: "Do I need experience?", a: "No. Beginners are welcome, and Computer Training is the place to start if you are new to technology." },
  { q: "Where and when do sessions run?", a: "Dates and venues are shared with registered applicants as each cohort opens. Register your interest and we will be in touch." },
];

export default function Training() {
  return (
    <>
      <Navbar />
      <RevealObserver />

      <main className="bg-cream text-ink">
        <PageHero
          eyebrow="Free hands-on training"
          title={<>Skills that pay. Training that&apos;s <em className="accent !text-gold">free.</em></>}
          intro="Practical, job-ready skills taught hands-on, at no cost to learners: the kind of skills that start a business, land a job, and keep a community safe."
          image={HeroPic}
        >
          <Link href="/get-involved" className="btn-primary">Register Your Interest →</Link>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-2.5 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-white">
            <BadgeCheck className="w-4 h-4 text-gold" />
            Every programme is free
          </span>
        </PageHero>

        {/* PROGRAMMES */}
        <section id="programmes" className="px-8 lg:px-[60px] py-[80px] lg:py-[120px] scroll-mt-[72px] lg:scroll-mt-[108px]">
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal mb-12 lg:mb-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7">
                <Eyebrow>Our programmes</Eyebrow>
                <h2 className="font-display text-[clamp(34px,4.6vw,56px)] font-extrabold tracking-[-.03em] leading-none">
                  Seven ways to <em className="accent">start.</em>
                </h2>
              </div>
              <p className="lg:col-span-5 text-[17px] text-ink2 leading-[1.7]">
                From your first day on a computer to flying a drone or defending a network, every programme is hands-on, beginner-friendly, and free.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {TRAININGS.map(({ icon: Icon, name, text, learn }, i) => (
                <article key={name} className={`reveal ${i % 3 ? `reveal-delay-${i % 3}` : ""} group bg-paper border border-line rounded-2xl p-8 flex flex-col`}>
                  <div className="flex items-start justify-between gap-4 mb-7">
                    <span className="w-[56px] h-[56px] rounded-full bg-brand-red-dim text-brand-red flex items-center justify-center transition-colors duration-300 group-hover:bg-brand-red group-hover:text-white">
                      <Icon className="w-6 h-6" />
                    </span>
                    <span className="rounded-full bg-gold/20 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase">Free</span>
                  </div>
                  <h3 className="font-display text-[22px] font-bold tracking-[-.02em] leading-[1.15] mb-3">{name}</h3>
                  <p className="text-[15px] text-ink2 leading-[1.6] mb-6">{text}</p>
                  <ul className="mt-auto flex flex-col gap-2.5 border-t border-line pt-5 list-none">
                    {learn.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[14px] text-ink leading-[1.45]">
                        <Check className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}

              <Link href="/girls-in-cybersecurity" className="reveal reveal-delay-1 group bg-forest text-white rounded-2xl p-8 flex flex-col justify-between min-h-[300px] cursor-none">
                <p className="font-mono text-[10px] font-semibold text-gold tracking-[0.18em] uppercase">Girls in Cybersecurity</p>
                <div>
                  <p className="font-display text-[28px] font-extrabold tracking-[-.02em] leading-[1.1] mb-3">
                    Every programme is open to girls and young women, free.
                  </p>
                  <p className="font-mono text-[12px] font-semibold text-gold tracking-[0.12em] uppercase">Our core mission →</p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="px-8 lg:px-[60px] py-[80px] lg:py-[120px] bg-forest text-white">
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal mb-12">
              <Eyebrow onDark>How it works</Eyebrow>
              <h2 className="font-display text-[clamp(34px,4.6vw,56px)] font-extrabold tracking-[-.03em] leading-none">
                Four steps from <em className="accent !text-gold">curious</em> to capable.
              </h2>
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 list-none">
              {STEPS.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className={`reveal ${i ? `reveal-delay-${i}` : ""} bg-forest2 border border-white/10 rounded-2xl p-7`}>
                  <div className="flex items-center justify-between mb-8">
                    <span className="w-[48px] h-[48px] rounded-full bg-white/10 text-gold flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-serif italic text-[44px] text-white/20 leading-none">0{i + 1}</span>
                  </div>
                  <h3 className="font-display text-[20px] font-bold tracking-[-.02em] mb-2.5">{title}</h3>
                  <p className="text-[15px] text-white/70 leading-[1.6]">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-8 lg:px-[60px] py-[80px] lg:py-[120px] bg-paper">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="reveal lg:col-span-4">
              <Eyebrow>Questions</Eyebrow>
              <h2 className="font-display text-[clamp(32px,4vw,48px)] font-extrabold tracking-[-.03em] leading-none">
                Good to <em className="accent">know.</em>
              </h2>
            </div>
            <div className="lg:col-span-8 flex flex-col gap-3">
              {FAQ.map(({ q, a }, i) => (
                <details key={q} className={`reveal ${i ? `reveal-delay-${i}` : ""} group bg-cream rounded-2xl px-7 py-5`} open={i === 0}>
                  <summary className="cursor-none list-none flex items-center justify-between gap-6 font-display text-[18px] font-bold tracking-[-.01em]">
                    {q}
                    <span className="w-8 h-8 shrink-0 rounded-full bg-paper flex items-center justify-center text-brand-red text-[20px] transition-transform duration-200 group-open:rotate-45">+</span>
                  </summary>
                  <p className="text-[15px] text-ink2 leading-[1.65] mt-3 pr-12">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <div className="pt-[80px] lg:pt-[110px]">
          <CtaBand
            title={<>Your free place is <em className="accent !text-gold">waiting.</em></>}
            text="Register your interest today and we will contact you as soon as the next cohort opens. Partners can sponsor a cohort or donate equipment."
            primary={{ label: "Register Your Interest", href: "/get-involved" }}
            secondary={{ label: "Sponsor a Cohort", href: "/partners" }}
          />
        </div>
      </main>

      <Footer />
    </>
  );
}
