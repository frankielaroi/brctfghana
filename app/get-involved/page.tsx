import type { Metadata } from "next";
import Link from "next/link";
import { MessagesSquare } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/ngo/PageHero";
import Eyebrow from "@/components/ngo/Eyebrow";
import InvolveForm from "@/components/ngo/InvolveForm";
import RevealObserver from "@/components/ngo/RevealObserver";
import { DISCORD_URL, REGISTER_URL } from "@/lib/content";
import HeroPic from "@/public/events/2025/event-5.jpg";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Join a free brCTF training, volunteer as a mentor, partner with us, or compete in brCTF 2026. There is a place for you in Ghana's cyber community.",
};

const ROLES = [
  { title: "Trainers", text: "Teach a session in your field, from CCTV and satellite installation to cybersecurity." },
  { title: "Mentors", text: "Guide a learner, and especially a girl, through her first steps in technology." },
  { title: "Judges & advisers", text: "Bring your expertise to brCTF as a judge, technical adviser, or challenge author." },
  { title: "Event crew", text: "Help run registration, logistics, and the three days of brCTF in October." },
];

export default function GetInvolved() {
  return (
    <>
      <Navbar />
      <RevealObserver />

      <main className="bg-cream text-ink">
        <PageHero
          eyebrow="Get involved"
          title={<>There is a place for <em className="accent !text-gold">you</em> here.</>}
          intro="Learn with us, teach with us, or fund the next cohort. Every free place in a classroom starts with someone who decided to show up."
          image={HeroPic}
        >
          <a href="#form" className="btn-primary">Choose How to Help →</a>
          <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost !text-white/85 !border-white/30 hover:!border-white/70">
            <MessagesSquare className="w-4 h-4" />
            Join our Discord
          </a>
        </PageHero>

        {/* FORM */}
        <section id="form" className="px-8 lg:px-[60px] py-[80px] lg:py-[120px] scroll-mt-[72px] lg:scroll-mt-[108px]">
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal mb-12 max-w-[760px]">
              <Eyebrow>Four ways in</Eyebrow>
              <h2 className="font-display text-[clamp(34px,4.6vw,56px)] font-extrabold tracking-[-.03em] leading-[1.02] mb-4">
                We are stronger <em className="accent">together.</em>
              </h2>
              <p className="text-[17px] text-ink2 leading-[1.7]">
                Pick the option that fits you and send us a message. Our team will get back to you with next steps.
              </p>
            </div>
            <InvolveForm />
          </div>
        </section>

        {/* VOLUNTEER ROLES */}
        <section className="px-8 lg:px-[60px] py-[80px] lg:py-[120px] bg-forest text-white">
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal mb-12">
              <Eyebrow onDark>Volunteer</Eyebrow>
              <h2 className="font-display text-[clamp(34px,4.6vw,56px)] font-extrabold tracking-[-.03em] leading-none">
                Give your time, change a <em className="accent !text-gold">life.</em>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {ROLES.map(({ title, text }, i) => (
                <div key={title} className={`reveal ${i ? `reveal-delay-${i}` : ""} bg-forest2 border border-white/10 rounded-2xl p-7`}>
                  <p className="font-serif italic text-[40px] text-gold leading-none mb-5">0{i + 1}</p>
                  <h3 className="font-display text-[20px] font-bold tracking-[-.02em] mb-2.5">{title}</h3>
                  <p className="text-[15px] text-white/70 leading-[1.6]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* QUICK LINKS */}
        <section className="px-8 lg:px-[60px] py-[80px] lg:py-[110px]">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { label: "Learn", title: "Browse the free training", href: "/training" },
              { label: "Partner", title: "Fund a cohort or sponsor brCTF", href: "/partners" },
              { label: "Compete", title: "Register a team for brCTF 2026", href: REGISTER_URL, external: true },
            ].map(({ label, title, href, external }, i) => {
              const className = `reveal ${i ? `reveal-delay-${i}` : ""} group flex flex-col justify-between min-h-[200px] rounded-2xl p-8 cursor-none ${i === 1 ? "bg-gold" : "bg-paper border border-line"}`;
              const body = (
                <>
                  <p className="font-mono text-[10px] font-semibold text-brand-red tracking-[0.18em] uppercase">{label}</p>
                  <p className="font-display text-[26px] font-extrabold tracking-[-.02em] leading-[1.1] flex items-end justify-between gap-4">
                    {title}
                    <span className="text-[24px] transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                  </p>
                </>
              );
              return external ? (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={className}>{body}</a>
              ) : (
                <Link key={label} href={href} className={className}>{body}</Link>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
