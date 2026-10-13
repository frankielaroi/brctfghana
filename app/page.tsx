"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useCountdown } from "@/hooks/useCountdown";
import Image from "next/image";
import Link from "next/link";

import {
  GraduationCap,
  Briefcase,
  Building2,
  Landmark,
  HeartHandshake,
  Trophy,
  Presentation,
  Wrench,
  Flag,
  Handshake,
  Mic,
  CalendarDays,
  MapPin,
  Users,
  Timer,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import HeroPic from "@/public/events/2025/event-1.jpg";
import FinalsPic from "@/public/events/2025/event-3.jpg";
import WomenInTech from "@/public/IMG_1610.jpg";
import Sponsors from "@/components/sponsors";
import { WebSiteSchema } from "@/app/schema";

const REGISTER_URL = "https://brctf.africa/";

const HERO_FACTS = [
  { icon: CalendarDays, badge: "22–24 Oct", label: "Finals, 2026" },
  { icon: MapPin, badge: "Accra", label: "Kobi's Event Centre" },
  { icon: Users, badge: "15", label: "Teams in the 2025 finals" },
  { icon: Timer, badge: "24h", label: "Live competition" },
];

const COMMUNITY = [
  { icon: GraduationCap, name: "Students", text: "Learning by doing" },
  { icon: Briefcase, name: "Professionals", text: "Sharing what works" },
  { icon: Building2, name: "Industry", text: "Opening doors" },
  { icon: Landmark, name: "Academia & Government", text: "Shaping the future" },
  { icon: HeartHandshake, name: "Mentors", text: "Lifting others up" },
];

const EVENT_DAYS = [
  { day: "Day 1", text: "Conference keynotes, technical workshops, and policy panels" },
  { day: "Day 2", text: "The 24-hour competition begins, with training labs, a cyber job fair, and exhibitions" },
  { day: "Day 3", text: "Competition finals and the awards ceremony" },
];

const VALUES = [
  {
    name: "Collaboration",
    text: "Academia, industry, and public institutions solve problems side by side. Sponsors, mentors, and partner organisations are part of the community, not spectators.",
  },
  {
    name: "Inclusion",
    text: "Students, professionals, and career-switchers are all welcome, and we actively create space for women to compete, lead, and mentor.",
  },
  {
    name: "Excellence",
    text: "Each edition builds on the last to raise standards, challenge complexity, and the participant experience.",
  },
  {
    name: "Practice",
    text: "Realistic scenarios and hands-on learning that translate directly to job readiness.",
  },
  {
    name: "Community",
    text: "We encourage knowledge sharing between participants, mentors, and industry professionals long after the scoreboard closes.",
  },
];

const PROGRAMMES = [
  {
    icon: Trophy,
    name: "The 24-hour competition",
    text: "Teams qualify online, then meet in person for a live Capture the Flag: Boot2Root challenges, Red vs Blue attack-and-detect rounds, and forensics and mobile puzzles.",
  },
  {
    icon: Presentation,
    name: "The cyber conference",
    text: "Keynotes, policy panels, and technical lightning talks that put government, industry, academia, and civil society in the same room.",
  },
  {
    icon: Wrench,
    name: "Training labs & workshops",
    text: "Hands-on technical sessions planned alongside the 2026 competition, so people leave with skills they can use on Monday.",
  },
  {
    icon: Briefcase,
    name: "Job fair & exhibitions",
    text: "A cyber job fair and industry exhibitions planned for 2026, where partner organisations meet emerging talent face to face.",
  },
];

const OBJECTIVES = [
  {
    title: "Build skills",
    text: "Enhance cybersecurity skills among students, professionals, and enthusiasts.",
  },
  {
    title: "Raise awareness",
    text: "Raise national awareness of cybersecurity threats and defences.",
  },
  {
    title: "Share knowledge",
    text: "Promote collaboration and knowledge sharing within Ghana's cybersecurity community.",
  },
  {
    title: "Discover talent",
    text: "Identify and develop talent for industry recruitment and national cyber resilience.",
  },
  {
    title: "Serve the nation",
    text: "Contribute to national cybersecurity efforts in line with Ghana's Digital Transformation and Cybersecurity Development agendas.",
  },
];

const CHAMPIONS = [
  {
    year: "2025",
    src: "/events/2025/first.jpg",
    alt: "2025 brCTF first-place champions holding up their trophy.",
    name: "REBIRTH",
  },
  {
    year: "2024",
    src: "/events/2024/first.jpg",
    alt: "2024 brCTF first-place champions posing with their award.",
    name: "sh3ll_sh0ck3rs",
  },
  {
    year: "2023",
    src: "/events/2023/first.jpg",
    alt: "2023 brCTF first-place champions celebrating their win.",
    name: "MidKnyt",
  },
];

const WAYS_IN = [
  {
    icon: Handshake,
    name: "Partner & Sponsor",
    text: "Stand with us as an organisation and invest in Ghana's next generation of defenders.",
  },
  {
    icon: Mic,
    name: "Volunteer & Mentor",
    text: "Serve as a mentor, judge, or technical adviser, or lead a talk or workshop.",
  },
  {
    icon: Flag,
    name: "Compete & Learn",
    text: "Build your team of four, sharpen your skills, and step into the arena.",
  },
];

const SCROLL_MT = "scroll-mt-[72px] lg:scroll-mt-[108px]";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed left-0 right-0 top-[72px] lg:top-[108px] z-[90] h-[3px] origin-left bg-[linear-gradient(90deg,var(--color-brand-red),var(--color-gold),var(--color-brand-green-light))]"
    />
  );
}

function Eyebrow({ children, onDark = false }: { children: React.ReactNode; onDark?: boolean }) {
  return (
    <p className={`font-mono text-[11px] font-semibold tracking-[0.2em] uppercase mb-4 flex items-center gap-3 ${onDark ? "text-gold" : "text-brand-red"}`}>
      <span className={`rule block w-8 h-[1px] ${onDark ? "bg-gold/60" : "bg-brand-red/50"}`}></span>
      {children}
    </p>
  );
}

export default function Home() {
  // Finals. "Z" pins this to GMT so the count is the same for every visitor.
  const countdown = useCountdown(new Date("2026-10-22T09:00:00Z"));

  const [activeValue, setActiveValue] = useState(0);
  const [activeWay, setActiveWay] = useState(0);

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

    return () => {
      observer.disconnect();
    };
  }, []);

  const [featured, ...pastChampions] = CHAMPIONS;

  return (
    <>
      <WebSiteSchema />
      <Navbar />
      <ScrollProgress />

      {/* HERO */}
      <section id="home" className="min-h-screen flex items-center relative pt-[120px] lg:pt-[170px] px-8 lg:px-[60px] pb-[90px] overflow-hidden bg-forest">
        <Image
          src={HeroPic}
          alt=""
          fill
          priority
          placeholder="blur"
          className="object-cover object-top opacity-45 kenburns"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/90 to-forest/50"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-transparent to-black/60"></div>

        <div className="relative max-w-[1200px] mx-auto w-full grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-14 lg:gap-16 items-center">
          <div>
            <div className="font-mono text-[11px] font-semibold text-gold tracking-[0.2em] uppercase mb-7 flex items-center gap-3 opacity-0 animate-[fadeUp_0.8s_0.2s_forwards]">
              <span className="block w-8 h-[1px] bg-gold/60"></span>
              brCTF
              <span className="text-white/40">·</span>
              Break the Code
            </div>

            <h1 className="font-display text-[clamp(44px,6.6vw,84px)] font-extrabold leading-[0.98] tracking-[-.04em] mb-6">
              <span className="line-mask"><span className="line-inner">Together, we secure</span></span>
              <span className="line-mask"><span className="line-inner [animation-delay:0.35s]">Ghana&apos;s digital <em className="accent !text-gold">future.</em></span></span>
            </h1>

            <p className="font-serif italic text-[clamp(22px,2.6vw,32px)] text-white/85 leading-[1.2] max-w-[520px] mb-6 opacity-0 animate-[fadeUp_0.8s_0.55s_forwards]">
              No one secures a nation alone.
            </p>

            <p className="text-[16px] font-light text-white/70 max-w-[540px] leading-[1.7] mb-10 opacity-0 animate-[fadeUp_0.8s_0.65s_forwards]">
              brCTF is a community-driven NGO uniting students, professionals, industry, and public institutions to identify, train, and empower Ghana&apos;s next generation of cybersecurity professionals. Every October, we bring them into one room.
            </p>

            <div className="flex flex-wrap items-center gap-4 opacity-0 animate-[fadeUp_0.8s_0.8s_forwards]">
              <a href="#get-involved" className="btn-primary">
                <HeartHandshake className="w-4 h-4" />
                Partner With Us
              </a>
              <a href="#about" className="btn-ghost !text-white/80 !border-white/25 hover:!border-white/60">Our Mission</a>
            </div>
          </div>

          <div className="bg-white/[0.06] backdrop-blur-md border border-white/15 rounded-2xl p-7 sm:p-9 opacity-0 animate-[fadeUp_0.8s_0.9s_forwards]">
            <p className="font-mono text-[10px] text-gold tracking-[0.18em] uppercase mb-4">
              4th Annual Finals begin in
            </p>

            <div className="flex gap-3 sm:gap-4 mb-7">
              {[
                { value: countdown.days, label: "Days" },
                { value: countdown.hours, label: "Hours" },
                { value: countdown.minutes, label: "Mins" },
                { value: countdown.seconds, label: "Secs" },
              ].map((unit) => (
                <div key={unit.label} className="flex-1 bg-black/30 border border-white/10 rounded-lg py-3 flex flex-col items-center gap-1.5">
                  <span className="font-mono text-[26px] sm:text-[32px] font-semibold leading-none">{unit.value}</span>
                  <span className="font-mono text-[9px] text-white/50 tracking-[0.1em] uppercase">{unit.label}</span>
                </div>
              ))}
            </div>

            <h2 className="font-display text-[24px] sm:text-[28px] font-bold leading-[1.2] tracking-[-.02em] mb-7">
              One arena for Ghana&apos;s entire cyber community.
            </h2>

            <ul className="flex flex-col gap-4">
              {HERO_FACTS.map(({ icon: Icon, badge, label }) => (
                <li key={label} className="flex items-center gap-4">
                  <span className="w-[42px] h-[42px] shrink-0 rounded-[10px] bg-white/10 border border-white/15 text-gold flex items-center justify-center">
                    <Icon className="w-[18px] h-[18px]" />
                  </span>
                  <span className="font-display text-[17px] font-bold tracking-[-.01em]">{badge}</span>
                  <span className="text-[14px] text-white/60">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* WHO WE BRING TOGETHER */}
      <section className="bg-paper text-ink border-b border-line px-8 lg:px-[60px] py-12">
        <div className="max-w-[1200px] mx-auto">
          <p className="reveal font-mono text-[11px] font-semibold text-ink2 tracking-[0.2em] uppercase text-center mb-8">
            One community. Many hands.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-8">
            {COMMUNITY.map(({ icon: Icon, name, text }, i) => (
              <div key={name} className={`reveal ${i ? `reveal-delay-${Math.min(i, 4)}` : ""} flex flex-col items-center text-center gap-2`}>
                <span className="w-[48px] h-[48px] rounded-full bg-brand-red-dim text-brand-red flex items-center justify-center mb-1">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="font-display text-[16px] font-bold tracking-[-.01em]">{name}</span>
                <span className="text-[13px] text-ink2">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UPCOMING PROGRAMME */}
      <section id="upcoming-event" className={`py-[80px] lg:py-[110px] px-8 lg:px-[60px] bg-cream text-ink ${SCROLL_MT}`}>
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="reveal relative aspect-[4/3] rounded-2xl overflow-hidden shadow-[0_30px_80px_-30px_rgba(23,19,15,0.45)]">
            <Image
              src={FinalsPic}
              alt="The 2025 brCTF winning team shaking hands with an organiser as they receive their trophy."
              fill
              className="object-cover settle"
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <p className="absolute bottom-6 left-6 font-mono text-[10px] text-white/80 tracking-[0.1em] uppercase">brCTF 2025 Finals</p>
          </div>

          <div className="reveal reveal-delay-1">
            <Eyebrow>Upcoming Programme</Eyebrow>
            <h2 className="font-display text-[clamp(34px,4.5vw,54px)] font-extrabold tracking-[-.03em] leading-[1.02] mb-4">
              brCTF 2026: The <em className="accent">Black Star</em> Edition
            </h2>
            <p className="font-serif italic text-[24px] text-ink2 mb-8">
              Three days in October, during National Cybersecurity Awareness Month
            </p>

            <dl className="flex flex-col gap-3 text-[15px] text-ink2 leading-[1.6] mb-7">
              <div className="flex gap-2"><dt className="font-semibold text-ink">Dates:</dt><dd>22–24 October 2026</dd></div>
              <div className="flex gap-2"><dt className="font-semibold text-ink">Venue:</dt><dd>Kobi&apos;s Event Centre, Accra</dd></div>
              <div className="flex gap-2"><dt className="font-semibold text-ink">Open to:</dt><dd>Students, professionals, and enthusiasts</dd></div>
            </dl>

            <ol className="flex flex-col gap-3 mb-9 list-none border-t border-line pt-6">
              {EVENT_DAYS.map(({ day, text }) => (
                <li key={day} className="flex gap-4 text-[15px] text-ink2 leading-[1.5]">
                  <span className="font-mono text-[10px] font-semibold text-white bg-forest rounded-full px-3 py-1 h-fit shrink-0 tracking-[0.12em] uppercase">{day}</span>
                  {text}
                </li>
              ))}
            </ol>

            <a href={REGISTER_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Register Now →
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className={`py-[80px] lg:py-[120px] px-8 lg:px-[60px] bg-paper text-ink ${SCROLL_MT}`}>
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="reveal">
            <Eyebrow>About Us</Eyebrow>
            <h2 className="font-display text-[clamp(36px,5vw,60px)] font-extrabold tracking-[-.03em] leading-none mb-6">
              A community built on <em className="accent">collaboration.</em>
            </h2>
            <p className="text-[17px] text-ink2 leading-[1.7] mb-9">
              Break the Code: Capture the Flag began in 2023 as a pioneering initiative to identify, train, and empower Ghana&apos;s next generation of cybersecurity professionals. Held every October during National Cybersecurity Awareness Month, it has grown into a national movement for skills development, community building, and talent discovery.
            </p>

            <div className="flex flex-wrap gap-2.5 mb-5">
              {VALUES.map((value, i) => (
                <button
                  key={value.name}
                  type="button"
                  onClick={() => setActiveValue(i)}
                  aria-pressed={activeValue === i}
                  className={`font-mono text-[11px] font-semibold tracking-[0.12em] uppercase px-4 py-2.5 rounded-md border cursor-none transition-colors duration-200 ${
                    activeValue === i
                      ? "bg-brand-red border-brand-red text-white"
                      : "border-line text-ink2 hover:text-ink hover:border-ink/40"
                  }`}
                >
                  {value.name}
                </button>
              ))}
            </div>
            <div role="status" className="bg-cream border-l-[3px] border-brand-red rounded-r-xl p-6 min-h-[132px]">
              <p className="font-mono text-[10px] font-semibold text-brand-red tracking-[0.18em] uppercase mb-2.5">Our Value</p>
              <p className="text-[15px] text-ink2 leading-[1.65]">{VALUES[activeValue].text}</p>
            </div>

            <Link href="/about" className="btn-outline mt-9">More About Us →</Link>
          </div>

          <div className="reveal reveal-delay-1 flex flex-col gap-5">
            <div className="bg-forest text-white p-8 sm:p-10 rounded-2xl relative overflow-hidden">
              <div className="absolute right-8 -top-6 font-serif text-[220px] text-white/[0.07] leading-none select-none pointer-events-none">
                &quot;
              </div>
              <p className="font-serif italic text-[26px] sm:text-[30px] leading-[1.3] relative">
                &quot;brCTF is more than just a competition. It is a movement to strengthen Ghana&apos;s cybersecurity future.&quot;
              </p>
              <p className="font-mono text-[11px] text-gold mt-5 tracking-[0.1em] uppercase">
                brCTF Organising Team
              </p>
            </div>

            <div className="bg-cream rounded-2xl p-8">
              <p className="font-mono text-[10px] font-semibold text-brand-red tracking-[0.18em] uppercase mb-3">Our Mission</p>
              <p className="text-[15px] text-ink2 leading-[1.65]">
                To empower individuals with practical cybersecurity skills and create opportunities for growth, innovation, and collaboration within Ghana&apos;s technology landscape.
              </p>
            </div>

            <div className="bg-cream rounded-2xl p-8">
              <p className="font-mono text-[10px] font-semibold text-brand-red tracking-[0.18em] uppercase mb-3">Our Vision</p>
              <p className="text-[15px] text-ink2 leading-[1.65]">
                To establish Ghana as a leading hub for cybersecurity excellence in Africa by continuously developing skilled professionals capable of securing modern digital infrastructure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section id="programmes" className={`py-[80px] lg:py-[120px] px-8 lg:px-[60px] bg-cream text-ink ${SCROLL_MT}`}>
        <div className="max-w-[1200px] mx-auto">
          <div className="reveal mb-12 lg:mb-14">
            <Eyebrow>What We Do</Eyebrow>
            <h2 className="font-display text-[clamp(36px,5vw,60px)] font-extrabold tracking-[-.03em] leading-none mb-5">
              More than a <em className="accent">competition.</em>
            </h2>
            <p className="text-[17px] text-ink2 max-w-[560px] leading-[1.7]">
              Each edition is built around four things, all of them designed to bring people together.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROGRAMMES.map(({ icon: Icon, name, text }, i) => (
              <div key={name} className={`reveal ${i ? `reveal-delay-${i}` : ""} bg-paper border border-line rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(23,19,15,0.4)]`}>
                <span className="w-[48px] h-[48px] rounded-full bg-brand-red-dim text-brand-red flex items-center justify-center mb-7">
                  <Icon className="w-5 h-5" />
                </span>
                <h3 className="font-display text-[21px] font-bold tracking-[-.02em] leading-[1.15] mb-3">{name}</h3>
                <p className="text-[15px] text-ink2 leading-[1.6]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE OBJECTIVES */}
      <section id="objectives" className={`py-[80px] lg:py-[120px] px-8 lg:px-[60px] bg-forest ${SCROLL_MT}`}>
        <div className="max-w-[1200px] mx-auto">
          <div className="reveal">
            <Eyebrow onDark>What We Stand For</Eyebrow>
            <h2 className="font-display text-[clamp(36px,5vw,60px)] font-extrabold tracking-[-.03em] leading-none mb-5">
              Our Core <em className="accent !text-gold">Objectives</em>
            </h2>
            <p className="text-[17px] font-light text-white/70 max-w-[560px] leading-[1.7] mb-14">
              Five goals guide every programme we run and every team we bring into the arena.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {OBJECTIVES.map(({ title, text }, i) => (
              <div key={title} className={`bg-forest2 border border-white/10 rounded-2xl p-8 relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 reveal ${i ? `reveal-delay-${Math.min(i, 4)}` : ""}`}>
                <p className="font-serif italic text-[56px] text-gold leading-none mb-6">0{i + 1}</p>
                <h3 className="font-display text-[22px] font-bold mb-3 tracking-[-.02em]">{title}</h3>
                <p className="text-[15px] text-white/70 leading-[1.65]">{text}</p>
              </div>
            ))}
            <Link href="/about" className="reveal reveal-delay-4 group bg-gold text-ink rounded-2xl p-8 flex flex-col justify-between min-h-[220px] cursor-none transition-all duration-300 hover:-translate-y-1">
              <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase">Our story</p>
              <p className="font-display text-[26px] font-extrabold tracking-[-.02em] leading-[1.1] flex items-end justify-between gap-4">
                See how it all started
                <ArrowRight className="w-6 h-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section id="champions" className={`py-[80px] lg:py-[120px] px-8 lg:px-[60px] bg-cream text-ink ${SCROLL_MT}`}>
        <div className="max-w-[1200px] mx-auto">
          <div className="reveal mb-10 lg:mb-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div>
              <Eyebrow>Our Impact</Eyebrow>
              <h2 className="font-display text-[clamp(36px,5vw,60px)] font-extrabold tracking-[-.03em] leading-none">
                Talent we&apos;ve <em className="accent">celebrated</em>
              </h2>
            </div>
            <Link href="/previous-champions" className="font-mono text-[12px] font-semibold text-brand-red tracking-[0.12em] uppercase border-b border-brand-red/50 pb-1.5 self-start sm:self-auto cursor-none transition-colors duration-200 hover:text-ink hover:border-ink/40">
              View All Champions →
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr] gap-5">
            <div className="reveal relative min-h-[380px] lg:min-h-[480px] rounded-2xl overflow-hidden bg-ink text-white group">
              <Image
                src={featured.src}
                alt={featured.alt}
                fill
                className="object-cover settle"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
                <span className="inline-flex items-center rounded-full bg-brand-red px-3 py-1 font-mono text-[10px] tracking-[0.12em] uppercase text-white mb-4">
                  Reigning Champions
                </span>
                <p className="font-display text-[clamp(34px,4vw,48px)] font-extrabold tracking-[-.03em] leading-none mb-2">{featured.name}</p>
                <p className="font-mono text-[11px] text-white/70 tracking-[0.12em] uppercase">brCTF {featured.year} · First Place</p>
              </div>
            </div>

            {pastChampions.map((winner, i) => (
              <div key={winner.year} className={`reveal reveal-delay-${i + 1} flex flex-col rounded-2xl overflow-hidden bg-paper border border-line transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(23,19,15,0.4)]`}>
                <div className="relative aspect-[4/3] lg:aspect-auto lg:flex-1 overflow-hidden">
                  <Image
                    src={winner.src}
                    alt={winner.alt}
                    fill
                    className="object-cover settle"
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <p className="font-mono text-[10px] font-semibold text-brand-red tracking-[0.18em] uppercase mb-2">Champions</p>
                  <p className="font-display text-[24px] font-extrabold tracking-[-.02em] leading-tight mb-3 break-words">{winner.name}</p>
                  <p className="font-mono text-[11px] text-ink2 tracking-[0.12em] uppercase">brCTF {winner.year}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="reveal mt-5 bg-paper border border-line rounded-2xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[10px] font-semibold text-brand-red tracking-[0.18em] uppercase mb-4">Last year · 23–25 October 2025</p>
              <h3 className="font-display text-[clamp(28px,3.4vw,42px)] font-extrabold tracking-[-.03em] leading-[1.05]">
                Osagyefo: Defending Ghana&apos;s <em className="accent">digital sovereignty.</em>
              </h3>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-5 text-[15px] text-ink2 leading-[1.65]">
              <p>
                brCTF 2025 opened with a cyber conference and closed with a 24-hour live final. Fifteen teams earned their place through online qualifiers, then spent a day and a night on Boot2Root, Red vs Blue, and forensics challenges, with lock-picking contests, cyber charades, and late-night snacks along the way.
              </p>
              <p className="text-ink font-medium">
                The Cyber Security Authority of Ghana joined as institutional partner, and the stage brought together voices from the Ministry of Education, CENDLOS, GIMPA, Deloitte Ghana, and the Ghana Domain Name Registry.
              </p>
              <p className="font-mono text-[11px] font-semibold text-ink tracking-[0.12em] uppercase border-t border-line pt-5">
                1st Rebirth <span className="text-brand-red mx-2">/</span> 2nd Kruskal99 <span className="text-brand-red mx-2">/</span> 3rd Uns33n
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WOMEN IN CYBER */}
      <section id="women-in-cyber" className={`py-[80px] lg:py-[120px] px-8 lg:px-[60px] bg-paper text-ink ${SCROLL_MT}`}>
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="reveal">
            <Eyebrow>Diversity & Inclusion</Eyebrow>
            <h2 className="font-display text-[clamp(36px,5vw,60px)] font-extrabold tracking-[-.03em] leading-none mb-5">
              Women in <em className="accent">Cyber.</em>
            </h2>
            <p className="text-[17px] text-ink2 max-w-[560px] leading-[1.7] mb-6">
              brCTF is committed to closing the gender gap in cybersecurity. We actively create space for women to compete, lead, and mentor the next generation of Ghana&apos;s digital defenders.
            </p>
            <p className="text-[15px] text-ink2 leading-[1.65] mb-8">
              From dedicated mentorship sessions to inclusive team-building support, we believe diverse perspectives make our security community stronger. At brCTF 2025, a Most Valuable Player award went to the top female competitor.
            </p>
            <a href="#get-involved" className="btn-primary">Join the Movement →</a>
          </div>

          <div className="reveal reveal-delay-1 relative aspect-[4/3] rounded-2xl overflow-hidden shadow-[0_30px_80px_-30px_rgba(23,19,15,0.45)]">
            <Image
              src={WomenInTech}
              alt="Two women at brCTF 2025, one presenting the other with a trophy on stage."
              fill
              className="object-cover settle"
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 font-mono text-[10px] text-white/80 tracking-[0.1em] uppercase">brCTF 2025</p>
          </div>
        </div>
      </section>

      {/* GET INVOLVED */}
      <section id="get-involved" className={`py-[80px] lg:py-[120px] px-8 lg:px-[60px] bg-cream text-ink ${SCROLL_MT}`}>
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="reveal">
            <Eyebrow>Get Involved</Eyebrow>
            <h2 className="font-display text-[clamp(36px,5vw,60px)] font-extrabold tracking-[-.03em] leading-none mb-5">
              We are stronger <em className="accent">together.</em>
            </h2>
            <p className="text-[17px] text-ink2 max-w-[520px] leading-[1.7] mb-9">
              We invite government institutions, private firms, and individuals to stand with us. Choose how you&apos;d like to be part of it.
            </p>

            <div className="flex flex-col gap-3">
              {WAYS_IN.map(({ icon: Icon, name, text }, i) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setActiveWay(i)}
                  aria-pressed={activeWay === i}
                  className={`flex items-center gap-5 text-left p-5 rounded-xl border-l-[3px] cursor-none transition-all duration-200 ${
                    activeWay === i
                      ? "bg-paper border-brand-red shadow-[0_18px_50px_-28px_rgba(23,19,15,0.45)]"
                      : "border-transparent hover:bg-paper/70"
                  }`}
                >
                  <span className={`w-[46px] h-[46px] shrink-0 rounded-full flex items-center justify-center transition-colors duration-200 ${
                    activeWay === i ? "bg-brand-red text-white" : "bg-brand-red-dim text-brand-red"
                  }`}>
                    <Icon className="w-5 h-5" />
                  </span>
                  <span>
                    <span className="block font-display text-[18px] font-bold tracking-[-.01em] mb-1">{name}</span>
                    <span className="block text-[14px] text-ink2 leading-[1.55]">{text}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="reveal reveal-delay-1 bg-forest text-white rounded-2xl p-7 sm:p-10 shadow-[0_30px_80px_-30px_rgba(12,43,30,0.7)]">
            <h3 className="font-display text-[30px] font-extrabold tracking-[-.02em] mb-2">
              Let&apos;s build it <em className="accent !text-gold">together</em>
            </h3>
            <p className="text-[14px] text-white/70 mb-7">
              Fill the form below for: <span className="text-white font-semibold">{WAYS_IN[activeWay].name}</span>
            </p>
            <ContactForm topic={WAYS_IN[activeWay].name} />
            <p className="text-[13px] text-white/50 mt-6">
              Prefer email?{" "}
              <a href="mailto:info@brctfghana.com" className="text-gold cursor-none transition-colors duration-200 hover:text-white">info@brctfghana.com</a>
            </p>
          </div>
        </div>
      </section>

      <Sponsors />
      <Footer />
    </>
  );
}
