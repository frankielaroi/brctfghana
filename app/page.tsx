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
  Handshake,
  Mic,
  Flag,
  CalendarDays,
  Users,
  Sparkles,
  ArrowRight,
  Monitor,
  Cctv,
  Fingerprint,
  Car,
  SatelliteDish,
  Drone,
  ShieldCheck,
  BadgeCheck,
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
  { icon: BadgeCheck, badge: "100%", label: "Free training, no fees" },
  { icon: Sparkles, badge: "Girls", label: "In Cybersecurity, our core mission" },
  { icon: CalendarDays, badge: "22–24 Oct", label: "brCTF 2026 finals, Accra" },
  { icon: Users, badge: "15", label: "Teams in the 2025 finals" },
];

const COMMUNITY = [
  { icon: GraduationCap, name: "Students", text: "Learning by doing" },
  { icon: Sparkles, name: "Girls & Young Women", text: "Leading the way" },
  { icon: Briefcase, name: "Professionals", text: "Sharing what works" },
  { icon: Building2, name: "Industry", text: "Opening doors" },
  { icon: Landmark, name: "Academia & Government", text: "Shaping the future" },
];

const GIRLS_PILLARS = [
  {
    title: "Learn for free",
    text: "Every one of our training programmes is open to girls and young women at no cost, from computer basics to cybersecurity.",
  },
  {
    title: "Compete & lead",
    text: "Inclusive team-building support and room to captain a team, take the stage, and be seen doing it.",
  },
  {
    title: "Mentor & be mentored",
    text: "Dedicated mentorship sessions that connect newcomers with people who have walked the path.",
  },
];

const TRAININGS = [
  {
    icon: Monitor,
    name: "Computer Training",
    text: "From first keystrokes to confident everyday use: the digital foundation every other skill is built on.",
  },
  {
    icon: Cctv,
    name: "CCTV Installation",
    text: "Plan, mount, cable, and configure camera systems that keep homes, shops, and offices safe.",
  },
  {
    icon: Fingerprint,
    name: "Biometric Device Installation",
    text: "Install and set up fingerprint and face-recognition systems for access control and attendance.",
  },
  {
    icon: Car,
    name: "Vehicle Tracking",
    text: "Fit, configure, and monitor GPS tracking devices for private cars and commercial fleets.",
  },
  {
    icon: SatelliteDish,
    name: "Satellite Installation",
    text: "Align dishes, run cabling, and commission satellite TV and internet connections.",
  },
  {
    icon: Drone,
    name: "Drone Pilot Training",
    text: "Learn to fly safely and confidently, with the skills behind aerial photography, survey, and mapping.",
  },
  {
    icon: ShieldCheck,
    name: "Cybersecurity & Ethical Hacking",
    text: "Hands-on challenges in web security, cryptography, forensics, and networks, the skills our competition is built on.",
  },
];

const STORY = [
  {
    year: "2023",
    title: "It started with a competition",
    text: "Break the Code: Capture the Flag began as a 24-hour hacking competition, held every October during National Cybersecurity Awareness Month.",
  },
  {
    year: "2025",
    title: "It grew into a movement",
    text: "A national conference, fifteen finalist teams, and the Cyber Security Authority of Ghana as institutional partner, with government, industry, and academia on one stage.",
  },
  {
    year: "Today",
    title: "Now we open the doors to everyone",
    text: "Free, hands-on training in the practical skills Ghana runs on, with girls and young women at the heart of everything we do.",
  },
];

const EVENT_DAYS = [
  { day: "Day 1", text: "Conference keynotes, technical workshops, and policy panels" },
  { day: "Day 2", text: "The 24-hour competition begins, with training labs, a cyber job fair, and exhibitions" },
  { day: "Day 3", text: "Competition finals and the awards ceremony" },
];

const VALUES = [
  {
    name: "Inclusion",
    text: "Girls and young women first, and everyone welcome: students, professionals, and career-switchers learn side by side.",
  },
  {
    name: "Access",
    text: "Our training is free. Cost should never decide who gets to build Ghana's digital future.",
  },
  {
    name: "Collaboration",
    text: "Academia, industry, and public institutions solve problems together. Partners are part of the community, not spectators.",
  },
  {
    name: "Practice",
    text: "Realistic scenarios and hands-on learning that translate directly into jobs and livelihoods.",
  },
  {
    name: "Excellence",
    text: "Each edition and every programme builds on the last, raising the standard every year.",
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
    icon: GraduationCap,
    name: "Join a Free Training",
    text: "Tell us which programme you want to take. Girls and young women are especially encouraged to apply.",
  },
  {
    icon: Handshake,
    name: "Partner & Sponsor",
    text: "Fund a training cohort, donate equipment, or stand with us at brCTF 2026.",
  },
  {
    icon: Mic,
    name: "Volunteer & Mentor",
    text: "Teach a class, mentor a learner, or serve as a judge or technical adviser.",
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
            <div className="font-mono text-[11px] font-semibold text-gold tracking-[0.2em] uppercase mb-7 flex flex-wrap items-center gap-x-3 gap-y-1 opacity-0 animate-[fadeUp_0.8s_0.2s_forwards]">
              <span className="block w-8 h-[1px] bg-gold/60"></span>
              A Ghanaian NGO
              <span className="text-white/40">·</span>
              Free training
              <span className="text-white/40">·</span>
              Girls in Cyber
            </div>

            <h1 className="font-display text-[clamp(44px,6.6vw,84px)] font-extrabold leading-[0.98] tracking-[-.04em] mb-6">
              <span className="line-mask"><span className="line-inner">Free skills.</span></span>
              <span className="line-mask"><span className="line-inner [animation-delay:0.2s]">Open doors.</span></span>
              <span className="line-mask"><span className="line-inner [animation-delay:0.4s]">A <em className="accent !text-gold">safer</em> Ghana.</span></span>
            </h1>

            <p className="font-serif italic text-[clamp(22px,2.6vw,32px)] text-white/85 leading-[1.2] max-w-[540px] mb-6 opacity-0 animate-[fadeUp_0.8s_0.7s_forwards]">
              No one secures a nation alone.
            </p>

            <p className="text-[16px] font-light text-white/75 max-w-[560px] leading-[1.7] mb-10 opacity-0 animate-[fadeUp_0.8s_0.8s_forwards]">
              brCTF is a Ghanaian NGO giving young people free, hands-on training in the skills the country runs on, from computers and CCTV to drones, satellites, and cybersecurity. Girls and young women are at the heart of everything we do.
            </p>

            <div className="flex flex-wrap items-center gap-4 opacity-0 animate-[fadeUp_0.8s_0.9s_forwards]">
              <a href="#training" className="btn-primary">
                <GraduationCap className="w-4 h-4" />
                Explore Free Training
              </a>
              <a href="#get-involved" className="btn-ghost !text-white/80 !border-white/25 hover:!border-white/60">Partner With Us</a>
            </div>
          </div>

          <div className="bg-white/[0.06] backdrop-blur-md border border-white/15 rounded-2xl p-7 sm:p-9 opacity-0 animate-[fadeUp_0.8s_1s_forwards]">
            <p className="font-mono text-[10px] text-gold tracking-[0.18em] uppercase mb-4">
              brCTF 2026 finals begin in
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
              Training that costs nothing. A future that&apos;s priceless.
            </h2>

            <ul className="flex flex-col gap-4">
              {HERO_FACTS.map(({ icon: Icon, badge, label }) => (
                <li key={label} className="flex items-center gap-4">
                  <span className="w-[42px] h-[42px] shrink-0 rounded-[10px] bg-white/10 border border-white/15 text-gold flex items-center justify-center">
                    <Icon className="w-[18px] h-[18px]" />
                  </span>
                  <span className="font-display text-[17px] font-bold tracking-[-.01em] shrink-0">{badge}</span>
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

      {/* GIRLS IN CYBERSECURITY: CORE MISSION */}
      <section id="women-in-cyber" className={`relative bg-forest text-white overflow-hidden ${SCROLL_MT}`}>
        <Image
          src={WomenInTech}
          alt="Two women at brCTF 2025, one presenting the other with a trophy on stage."
          fill
          placeholder="blur"
          className="object-cover object-[50%_22%] kenburns"
          sizes="100vw"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/80 to-forest/10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-forest/80 via-transparent to-transparent"></div>

        <div className="relative max-w-[1200px] mx-auto px-8 lg:px-[60px] min-h-[760px] lg:min-h-[860px] flex flex-col justify-end pt-[260px] pb-[64px] lg:pb-[80px]">
          <div className="reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10 lg:mb-14">
            <div className="lg:col-span-8">
              <Eyebrow onDark>Our core mission</Eyebrow>
              <h2 className="font-display text-[clamp(52px,8.4vw,120px)] font-extrabold tracking-[-.045em] leading-[0.92] mb-6">
                Girls in <em className="accent !text-gold">Cybersecurity.</em>
              </h2>
              <p className="font-serif italic text-[clamp(22px,2.6vw,32px)] text-white/90 leading-[1.25] max-w-[640px] mb-5">
                Ghana cannot be defended by half its talent.
              </p>
              <p className="text-[17px] text-white/80 leading-[1.65] max-w-[620px]">
                Girls in Cybersecurity is not a side project. It is the reason we exist. We put girls and young women at the centre of our free training, our competition, and our stage, and we will not stop until the room looks like Ghana.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <a href="#get-involved" className="btn-primary">
                Join Girls in Cyber →
              </a>
            </div>
          </div>

          <p className="reveal font-mono text-[11px] font-semibold text-gold tracking-[0.14em] uppercase mb-6">
            At brCTF 2025, a Most Valuable Player award went to the top female competitor.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-white/25">
            {GIRLS_PILLARS.map(({ title, text }, i) => (
              <div key={title} className={`reveal ${i ? `reveal-delay-${i}` : ""} pt-6 pb-2 md:pr-8 ${i ? "md:border-l md:border-white/25 md:pl-8" : ""}`}>
                <p className="font-display text-[24px] font-bold tracking-[-.02em] mb-2.5">
                  <span className="font-serif italic font-normal text-gold mr-2">0{i + 1}</span>
                  {title}
                </p>
                <p className="text-[15px] text-white/75 leading-[1.6]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FREE TRAINING */}
      <section id="training" className={`py-[80px] lg:py-[120px] px-8 lg:px-[60px] bg-cream text-ink ${SCROLL_MT}`}>
        <span id="programmes" className={`block ${SCROLL_MT}`}></span>
        <div className="max-w-[1200px] mx-auto">
          <div className="reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 lg:mb-14">
            <div className="lg:col-span-7">
              <Eyebrow>Free hands-on training</Eyebrow>
              <h2 className="font-display text-[clamp(36px,5.4vw,68px)] font-extrabold tracking-[-.035em] leading-[0.98]">
                Skills that pay.<br />Training that&apos;s <em className="accent">free.</em>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[17px] text-ink2 leading-[1.7] mb-5">
                Practical, job-ready skills taught hands-on, at no cost to learners. The kind of skills that start a business, land a job, and keep a community safe.
              </p>
              <p className="inline-flex items-center gap-2 rounded-full bg-forest text-white px-4 py-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase">
                <BadgeCheck className="w-4 h-4 text-gold" />
                Every programme is free
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRAININGS.map(({ icon: Icon, name, text }, i) => (
              <div key={name} className={`reveal ${i % 4 ? `reveal-delay-${i % 4}` : ""} group relative bg-paper border border-line rounded-2xl p-7 flex flex-col hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(23,19,15,0.4)]`}>
                <span className="absolute top-6 right-6 rounded-full bg-gold/20 text-ink px-2.5 py-1 font-mono text-[9px] font-semibold tracking-[0.14em] uppercase">Free</span>
                <span className="w-[52px] h-[52px] rounded-full bg-brand-red-dim text-brand-red flex items-center justify-center mb-7 transition-colors duration-300 group-hover:bg-brand-red group-hover:text-white">
                  <Icon className="w-[22px] h-[22px]" />
                </span>
                <h3 className="font-display text-[20px] font-bold tracking-[-.02em] leading-[1.15] mb-3">{name}</h3>
                <p className="text-[15px] text-ink2 leading-[1.6]">{text}</p>
              </div>
            ))}

            <a href="#get-involved" className="reveal reveal-delay-3 group bg-forest text-white rounded-2xl p-7 flex flex-col justify-between min-h-[240px] cursor-none hover:-translate-y-1">
              <p className="font-mono text-[10px] font-semibold text-gold tracking-[0.18em] uppercase">Places are limited</p>
              <p className="font-display text-[26px] font-extrabold tracking-[-.02em] leading-[1.1] flex items-end justify-between gap-4">
                Register your interest
                <ArrowRight className="w-6 h-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* OUR STORY + ABOUT */}
      <section id="about" className={`py-[80px] lg:py-[120px] px-8 lg:px-[60px] bg-paper text-ink ${SCROLL_MT}`}>
        <div className="max-w-[1200px] mx-auto">
          <div className="reveal mb-12 lg:mb-16">
            <Eyebrow>Our story</Eyebrow>
            <h2 className="font-display text-[clamp(36px,5vw,60px)] font-extrabold tracking-[-.03em] leading-none">
              From a competition to a <em className="accent">movement.</em>
            </h2>
          </div>

          <ol className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-16 lg:mb-24 list-none">
            {STORY.map(({ year, title, text }, i) => (
              <li key={year} className={`reveal ${i ? `reveal-delay-${i}` : ""} relative bg-cream rounded-2xl p-8 ${i === STORY.length - 1 ? "bg-forest text-white" : ""}`}>
                <p className={`font-serif italic text-[48px] leading-none mb-6 ${i === STORY.length - 1 ? "text-gold" : "text-brand-red"}`}>{year}</p>
                <h3 className="font-display text-[22px] font-bold tracking-[-.02em] leading-[1.15] mb-3">{title}</h3>
                <p className={`text-[15px] leading-[1.65] ${i === STORY.length - 1 ? "text-white/75" : "text-ink2"}`}>{text}</p>
              </li>
            ))}
          </ol>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div className="reveal">
              <Eyebrow>About us</Eyebrow>
              <h2 className="font-display text-[clamp(32px,4.4vw,52px)] font-extrabold tracking-[-.03em] leading-none mb-6">
                A community built on <em className="accent">collaboration.</em>
              </h2>
              <p className="text-[17px] text-ink2 leading-[1.7] mb-9">
                brCTF was created to identify, train, and empower Ghana&apos;s next generation of technology and cybersecurity professionals. We bring students, professionals, industry, and public institutions together, and we make sure the door is open to everyone, whatever they can afford.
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
              <div role="status" className="bg-cream border-l-[3px] border-brand-red rounded-r-xl p-6 min-h-[120px]">
                <p className="font-mono text-[10px] font-semibold text-brand-red tracking-[0.18em] uppercase mb-2.5">Our value</p>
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
                <p className="font-mono text-[10px] font-semibold text-brand-red tracking-[0.18em] uppercase mb-3">Our mission</p>
                <p className="text-[15px] text-ink2 leading-[1.65]">
                  To empower individuals with practical cybersecurity skills and create opportunities for growth, innovation, and collaboration within Ghana&apos;s technology landscape.
                </p>
              </div>

              <div className="bg-cream rounded-2xl p-8">
                <p className="font-mono text-[10px] font-semibold text-brand-red tracking-[0.18em] uppercase mb-3">Our vision</p>
                <p className="text-[15px] text-ink2 leading-[1.65]">
                  To establish Ghana as a leading hub for cybersecurity excellence in Africa by continuously developing skilled professionals capable of securing modern digital infrastructure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE OBJECTIVES */}
      <section id="objectives" className={`py-[80px] lg:py-[120px] px-8 lg:px-[60px] bg-forest ${SCROLL_MT}`}>
        <div className="max-w-[1200px] mx-auto">
          <div className="reveal">
            <Eyebrow onDark>What we stand for</Eyebrow>
            <h2 className="font-display text-[clamp(36px,5vw,60px)] font-extrabold tracking-[-.03em] leading-none mb-5">
              Our Core <em className="accent !text-gold">Objectives</em>
            </h2>
            <p className="text-[17px] font-light text-white/70 max-w-[560px] leading-[1.7] mb-14">
              Five goals guide every programme we run and every learner we welcome.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {OBJECTIVES.map(({ title, text }, i) => (
              <div key={title} className={`bg-forest2 border border-white/10 rounded-2xl p-8 relative overflow-hidden hover:-translate-y-1 hover:border-gold/40 reveal ${i ? `reveal-delay-${Math.min(i, 4)}` : ""}`}>
                <p className="font-serif italic text-[56px] text-gold leading-none mb-6">0{i + 1}</p>
                <h3 className="font-display text-[22px] font-bold mb-3 tracking-[-.02em]">{title}</h3>
                <p className="text-[15px] text-white/70 leading-[1.65]">{text}</p>
              </div>
            ))}
            <Link href="/about" className="reveal reveal-delay-4 group bg-gold text-ink rounded-2xl p-8 flex flex-col justify-between min-h-[220px] cursor-none hover:-translate-y-1">
              <p className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase">Our story</p>
              <p className="font-display text-[26px] font-extrabold tracking-[-.02em] leading-[1.1] flex items-end justify-between gap-4">
                See how it all started
                <ArrowRight className="w-6 h-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
              </p>
            </Link>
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
            <Eyebrow>Our flagship event</Eyebrow>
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

      {/* IMPACT */}
      <section id="champions" className={`py-[80px] lg:py-[120px] px-8 lg:px-[60px] bg-paper text-ink ${SCROLL_MT}`}>
        <div className="max-w-[1200px] mx-auto">
          <div className="reveal mb-10 lg:mb-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div>
              <Eyebrow>Our impact</Eyebrow>
              <h2 className="font-display text-[clamp(36px,5vw,60px)] font-extrabold tracking-[-.03em] leading-none">
                Talent we&apos;ve <em className="accent">celebrated</em>
              </h2>
            </div>
            <Link href="/previous-champions" className="font-mono text-[12px] font-semibold text-brand-red tracking-[0.12em] uppercase border-b border-brand-red/50 pb-1.5 self-start sm:self-auto cursor-none transition-colors duration-200 hover:text-ink hover:border-ink/40">
              View All Champions →
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr] gap-5">
            <div className="reveal relative min-h-[380px] lg:min-h-[480px] rounded-2xl overflow-hidden bg-ink text-white">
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
              <div key={winner.year} className={`reveal reveal-delay-${i + 1} flex flex-col rounded-2xl overflow-hidden bg-cream border border-line hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(23,19,15,0.4)]`}>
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

          <div className="reveal mt-5 bg-cream border border-line rounded-2xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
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

      {/* GET INVOLVED */}
      <section id="get-involved" className={`py-[80px] lg:py-[120px] px-8 lg:px-[60px] bg-cream text-ink ${SCROLL_MT}`}>
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="reveal">
            <Eyebrow>Get involved</Eyebrow>
            <h2 className="font-display text-[clamp(36px,5vw,60px)] font-extrabold tracking-[-.03em] leading-none mb-5">
              We are stronger <em className="accent">together.</em>
            </h2>
            <p className="text-[17px] text-ink2 max-w-[520px] leading-[1.7] mb-9">
              Learn with us, teach with us, or fund the next cohort. Every free place in a classroom starts with someone who decided to show up.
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
