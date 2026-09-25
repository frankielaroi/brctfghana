"use client";

import { useEffect, useState } from "react";
import { useCountdown } from "@/hooks/useCountdown";
import Image from "next/image";

import { Target, Rocket, Shield } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Pic from "@/public/events/2025/event-1.jpg"
import WomenInTech from "@/public/IMG_1610.jpg";
import Sponsors from "@/components/sponsors";
import { WebSiteSchema } from "@/app/schema";

export default function Home() {
  // Qualifiers, not the finals. "Z" pins this to GMT so the count is the same for every visitor.
  const countdown = useCountdown(new Date("2026-10-01T08:00:00Z"));

  const [heroTyping, setHeroTyping] = useState("");
  const heroSubtitle = "Ghana's Cybersecurity Battleground — From Foothold to Root, Attack to Defense";

  useEffect(() => {
    let i = 0;
    const interval = setTimeout(() => {
      const typeInterval = setInterval(() => {
        if (i < heroSubtitle.length) {
          setHeroTyping(heroSubtitle.substring(0, i + 1));
          i++;
        } else {
          clearInterval(typeInterval);
        }
      }, 50);
      return () => clearInterval(typeInterval);
    }, 1200); // start after fade up

    return () => clearTimeout(interval);
  }, []);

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

  return (
    <>
      <WebSiteSchema />
      <Navbar />

      {/* PAGE 1: HERO */}
      <section id="home" className="min-h-screen flex flex-col justify-center relative pt-[140px] lg:pt-[140px] px-8 lg:px-[60px] pb-[80px] overflow-hidden">
        <div className="hero-grid"></div>
        <div className="hero-glow"></div>

        <div className="font-mono text-[11px] font-semibold text-brand-red-light tracking-[0.2em] uppercase mb-7 opacity-0 animate-[fadeUp_0.8s_0.2s_forwards]">
          22 – 24 Oct 2026
          <span className="text-muted mx-2">·</span>
          Kobi&apos;s Event Centre, Accra
          <span className="text-muted mx-2">·</span>
          4th Annual
        </div>

        <h1 className="font-display text-[clamp(44px,8vw,96px)] lg:text-[clamp(56px,8vw,96px)] font-extrabold leading-[0.95] tracking-[-.04em] mb-6 max-w-[900px] opacity-0 animate-[fadeUp_0.8s_0.4s_forwards]">
          Break The <span className="text-brand-red">Code.</span><br />
          <span className="text-muted">Capture</span> the Flag.
        </h1>

        <p className="text-[18px] font-light text-muted2 max-w-[540px] leading-[1.6] mb-12 opacity-0 animate-[fadeUp_0.8s_0.6s_forwards]">
          {heroTyping}
          <span className={`${heroTyping.length === heroSubtitle.length ? 'animate-pulse' : ''} border-r-2 border-brand-red ml-1 inline-block h-[1em] translate-y-[2px]`}></span>
          <br className="hidden sm:block" />
          <span className={`block mt-2 transition-opacity duration-1000 ${heroTyping.length === heroSubtitle.length ? 'opacity-100' : 'opacity-0'}`}>
            The Black Star Edition — Engineering Excellence for Ghana.
          </span>
        </p>

        <div className="flex items-center gap-4 mb-20 opacity-0 animate-[fadeUp_0.8s_0.8s_forwards]">
          <a href="/contact" className="btn-primary">Contact Us →</a>
          <a href="/about" className="btn-ghost">About Us</a>
        </div>

        <div className="max-w-[640px] mb-12 opacity-0 animate-[fadeUp_0.8s_0.9s_forwards]">
          <h2 className="font-display text-[clamp(24px,3.5vw,34px)] font-extrabold tracking-[-.02em] leading-[1.15] mb-4">
            THE TIME IS NOW.
          </h2>
          <p className="text-[16px] font-light text-muted2 leading-[1.7] mb-1">
            The challenge is live. The battlefield is set. Your team is waiting.
          </p>
          <p className="text-[16px] font-light text-muted2 leading-[1.7] mb-4">
            Whether you&apos;re ready to attack, defend, break codes, or prove your skills, BrCTF is calling.
          </p>
          <p className="font-mono text-[12px] text-brand-red-light tracking-[0.12em] uppercase mb-4">
            Qualifiers: 1&ndash;4 October 2026
          </p>
          <p className="text-[16px] font-light text-muted2 leading-[1.7] mb-6">
            Build your team. Sharpen your skills. Step into the challenge.
          </p>
          <a
            href="https://brctf.africa/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center"
          >
            Register Now →
          </a>
        </div>

        <div className="opacity-0 animate-[fadeUp_0.8s_1s_forwards]">
          <p className="font-mono text-[10px] text-muted tracking-[0.15em] uppercase mb-3">
            Time until qualifiers begin
          </p>
          <div className="flex gap-3 sm:gap-6">
            <div className="flex flex-col items-center gap-1">
              <span className="font-mono text-[32px] sm:text-[44px] font-semibold leading-none min-w-[2ch] text-center">
                {countdown.days.padStart(3, "0")}
              </span>
              <span className="font-mono text-[9px] text-muted tracking-[0.1em] uppercase">Days</span>
            </div>
            <span className="font-mono text-[36px] text-brand-red self-start mt-1 opacity-50">:</span>
            <div className="flex flex-col items-center gap-1">
              <span className="font-mono text-[32px] sm:text-[44px] font-semibold leading-none min-w-[2ch] text-center">
                {countdown.hours}
              </span>
              <span className="font-mono text-[9px] text-muted tracking-[0.1em] uppercase">Hours</span>
            </div>
            <span className="font-mono text-[36px] text-brand-red self-start mt-1 opacity-50">:</span>
            <div className="flex flex-col items-center gap-1">
              <span className="font-mono text-[32px] sm:text-[44px] font-semibold leading-none min-w-[2ch] text-center">
                {countdown.minutes}
              </span>
              <span className="font-mono text-[9px] text-muted tracking-[0.1em] uppercase">Mins</span>
            </div>
            <span className="font-mono text-[36px] text-brand-red self-start mt-1 opacity-50">:</span>
            <div className="flex flex-col items-center gap-1">
              <span className="font-mono text-[32px] sm:text-[44px] font-semibold leading-none min-w-[2ch] text-center">
                {countdown.seconds}
              </span>
              <span className="font-mono text-[9px] text-muted tracking-[0.1em] uppercase">Secs</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-9 left-[32px] lg:left-[60px] flex items-center gap-2.5 opacity-0 animate-[fadeUp_0.8s_1.4s_forwards]">
          <div className="w-[40px] h-[1px] bg-muted relative overflow-hidden">
            <div className="absolute inset-0 bg-brand-red animate-scrollSlide [animation-delay:1.5s]"></div>
          </div>
          <span className="font-mono text-[10px] text-muted tracking-[0.12em] uppercase">Scroll to explore</span>
        </div>
      </section>

      <section className="px-8 lg:px-[60px] pb-12">
        <div className="max-w-[1200px] mx-auto">
          <div className="w-full min-h-[240px] md:min-h-[420px] bg-surface border border-border rounded-2xl relative overflow-hidden group reveal">
            <Image
              src={Pic}
              alt="Dramatic competition-floor photo with teams working on laptops in a dimly lit hall, red accent lights, and a visible projected countdown timer."
              objectFit="true"
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1200px"
              loading="lazy"
              priority={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <p className="font-mono text-[11px] text-muted tracking-[0.1em] uppercase">
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WOMEN IN CYBER */}
      {/* WOMEN IN CYBER */}
      <section id="women-in-cyber" className="py-[80px] lg:py-[120px] px-8 lg:px-[60px]">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="reveal">
              <p className="font-mono text-[11px] text-brand-red-light tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
                Diversity & Inclusion
                <span className="block w-8 h-[1px] bg-brand-red/50"></span>
              </p>
              <h2 className="font-display text-[clamp(36px,5vw,60px)] font-extrabold tracking-[-.03em] leading-none mb-5">
                Women in Cyber.
              </h2>
              <p className="text-[17px] font-light text-muted2 max-w-[560px] leading-[1.7] mb-6">
                brCTF is committed to closing the gender gap in cybersecurity. We actively create space for women to compete, lead, and mentor the next generation of Ghana&apos;s digital defenders.
              </p>
              <p className="text-[15px] text-muted2 leading-[1.65] mb-8">
                From dedicated mentorship sessions to inclusive team-building support, we believe diverse perspectives make our security community stronger. Whether you are a student, professional, or career-switcher, there is a place for you here.
              </p>
              <div className="flex items-center gap-4">
                <a href="/contact" className="btn-primary">Join the Movement →</a>
              </div>
            </div>
          

            
              
              
              

              {/* Stats */}
              <div className="reveal reveal-delay-1 relative aspect-[4/3] rounded-2xl overflow-hidden border border-border bg-surface">
                <Image
                  src={WomenInTech}
                  alt="Women participants collaborating at brCTF 2025."
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <p className="font-mono text-[10px] text-muted tracking-[0.1em] uppercase">brCTF 2025</p>
                </div>
              </div>

              
            </div>
          </div>
      
      </section>

      <section className="px-8 lg:px-[60px] py-16 lg:py-24 bg-black">
        <div className="max-w-[1200px] mx-auto">
          <div className="reveal mb-10 lg:mb-14 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div>
              <p className="font-mono text-[11px] text-brand-red-light tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
              Previous Winners
              <span className="block w-8 h-[1px] bg-brand-red/50"></span>
              </p>
              <h2 className="font-display text-[clamp(36px,5vw,60px)] font-extrabold tracking-[-.03em] leading-none mb-5">
                Champions from each edition.
              </h2>
              <p className="text-[17px] font-light text-muted2 max-w-[640px] leading-[1.7]">
                Celebrating the first-place teams who earned their place in the
                brCTF hall of fame.
              </p>
            </div>

            <a href="/previous-champions" className="btn-ghost self-start lg:self-auto">
              See Full Champions List →
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                year: "2025",
                src: "/events/2025/first.jpg",
                alt: "2025 brCTF first-place champions holding up their trophy.",
                label: "Champion",
                note: "2025 first-place winning team.",
                name: "REBIRTH",
              },
              {
                year: "2024",
                src: "/events/2024/first.jpg",
                alt: "2024 brCTF first-place champions posing with their award.",
                label: "Champion",
                note: "2024 first-place winning team.",
                name: "sh3ll_sh0ck3rs",
              },
              {
                year: "2023",
                src: "/events/2023/first.jpg",
                alt: "2023 brCTF first-place champions celebrating their win.",
                label: "Champion",
                note: "2023 first-place winning team.",
                name: "MidKnyt",
              },
            ].map((winner) => (
              <div
                key={`${winner.year}-${winner.label}`}
                className="bg-surface border border-border rounded-2xl overflow-hidden reveal transition-all duration-300 hover:border-brand-red/30 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={winner.src}
                    alt={winner.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                  <div className="absolute top-4 left-4 inline-flex items-center rounded-full bg-black/70 px-3 py-1 font-mono text-[10px] tracking-[0.12em] uppercase text-white">
                    {winner.label}
                  </div>

                  <div className="absolute bottom-4 left-4 inline-flex items-center rounded-full bg-brand-red/85 px-3 py-1 font-mono text-[10px] tracking-[0.12em] uppercase text-white">
                    {winner.year}
                  </div>
                </div>

                <div className="p-6">
                  <p className="font-mono text-[11px] text-brand-red-light tracking-[0.2em] uppercase mb-3">
                    {winner.year}
                  </p>
                  <p className="font-display text-[22px] font-bold tracking-[-.02em] mb-1">
                    {winner.label}
                  </p>
                  <p className="font-display text-[30px] font-extrabold tracking-[-.02em] leading-none mb-3 text-white">
                    {winner.name}
                  </p>
                  <p className="text-[14px] text-muted2 leading-[1.6]">{winner.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <div className="bg-surface border-y border-border px-8 lg:px-[60px] flex flex-col sm:flex-row items-stretch">
        <div className="flex-1 flex flex-col items-center justify-center p-9 sm:py-9 sm:px-5 border-b sm:border-b-0 sm:border-r border-border relative overflow-hidden group reveal">
          <span className="font-display text-[40px] font-extrabold tracking-[-.03em] leading-none mb-1.5">
            $<span className="text-brand-red">10K</span>+
          </span>
          <span className="font-mono text-[10px] text-muted tracking-[0.12em] uppercase mt-1.5">Prize Pool</span>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-brand-red transition-all duration-400 group-hover:w-[60%]"></div>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-9 sm:py-9 sm:px-5 border-b sm:border-b-0 sm:border-r border-border relative overflow-hidden group reveal reveal-delay-1">
          <span className="font-display text-[40px] font-extrabold tracking-[-.03em] leading-none mb-1.5">
            72<span className="text-brand-red">h</span>
          </span>
          <span className="font-mono text-[10px] text-muted tracking-[0.12em] uppercase mt-1.5">Duration</span>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-brand-red transition-all duration-400 group-hover:w-[60%]"></div>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-9 sm:py-9 sm:px-5 border-b sm:border-b-0 sm:border-r border-border relative overflow-hidden group reveal reveal-delay-2">
          <span className="font-display text-[40px] font-extrabold tracking-[-.03em] leading-none mb-1.5">
            4<span className="text-brand-red">+</span>
          </span>
          <span className="font-mono text-[10px] text-muted tracking-[0.12em] uppercase mt-1.5">Challenge Tracks</span>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-brand-red transition-all duration-400 group-hover:w-[60%]"></div>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-9 sm:py-9 sm:px-5 border-b sm:border-b-0 sm:border-r border-border relative overflow-hidden group reveal reveal-delay-3">
          <span className="font-display text-[40px] font-extrabold tracking-[-.03em] leading-none mb-1.5">
            Oct <span className="text-brand-red">22</span>
          </span>
          <span className="font-mono text-[10px] text-muted tracking-[0.12em] uppercase mt-1.5">Competition Date</span>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-brand-red transition-all duration-400 group-hover:w-[60%]"></div>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-9 sm:py-9 sm:px-5 relative overflow-hidden group reveal reveal-delay-4">
          <span className="font-display text-[40px] font-extrabold tracking-[-.03em] leading-none mb-1.5">
            All <span className="text-brand-red">Lvl</span>
          </span>
          <span className="font-mono text-[10px] text-muted tracking-[0.12em] uppercase mt-1.5">Experience Welcome</span>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-brand-red transition-all duration-400 group-hover:w-[60%]"></div>
        </div>
      </div>

      {/* PAGE 2: ABOUT / WHY BRCTF */}
      <section id="about" className="py-[80px] lg:py-[120px] px-8 lg:px-[60px] bg-black">
        <div className="max-w-[1200px] mx-auto">
          <div className="reveal">
            <p className="font-mono text-[11px] text-brand-red-light tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
              Why brCTF
              <span className="block w-8 h-[1px] bg-brand-red/50"></span>
            </p>
            <h2 className="font-display text-[clamp(36px,5vw,60px)] font-extrabold tracking-[-.03em] leading-none mb-5">
              Compete. Learn.<br />Defend Ghana.
            </h2>
            <p className="text-[17px] font-light text-muted2 max-w-[560px] leading-[1.7] mb-16">
              Real-world challenges in a controlled arena. Three reasons the top minds in cybersecurity choose brCTF.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-[2px] bg-border border border-border rounded-xl overflow-hidden">
            <div className="bg-surface p-12 lg:px-9 lg:py-12 relative group transition-colors duration-300 hover:bg-surface2 reveal">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-red scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></div>
              <p className="font-mono text-[11px] text-muted tracking-[0.1em] mb-8">01 /</p>
              <div className="text-brand-red w-[44px] h-[44px] border border-border2 rounded-[10px] flex items-center justify-center mb-6">
                <Target className="w-5 h-5 opacity-90" />
              </div>
              <h3 className="font-display text-[22px] font-bold mb-3 tracking-[-.02em]">Validate Your Readiness</h3>
              <p className="text-[15px] text-muted2 leading-[1.65]">
                Emulate real threats. Validate readiness. Replicate adversarial behaviours in threat emulation programs — so your teams are confident, capable, and prepared from day zero.
              </p>
            </div>
            
            <div className="bg-surface p-12 lg:px-9 lg:py-12 relative group transition-colors duration-300 hover:bg-surface2 reveal reveal-delay-1">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-red scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></div>
              <p className="font-mono text-[11px] text-muted tracking-[0.1em] mb-8">02 /</p>
              <div className="text-brand-red w-[44px] h-[44px] border border-border2 rounded-[10px] flex items-center justify-center mb-6">
                <Rocket className="w-5 h-5 opacity-90" />
              </div>
              <h3 className="font-display text-[22px] font-bold mb-3 tracking-[-.02em]">Develop Your Workforce</h3>
              <p className="text-[15px] text-muted2 leading-[1.65]">
                Speed up talent development with adaptive, role-specific challenges and assessments. Build practical skills for job readiness. Corporate scouts attend every year to recruit top performers.
              </p>
            </div>

            <div className="bg-surface p-12 lg:px-9 lg:py-12 relative group transition-colors duration-300 hover:bg-surface2 reveal reveal-delay-2">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-red scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></div>
              <p className="font-mono text-[11px] text-muted tracking-[0.1em] mb-8">03 /</p>
              <div className="text-brand-red w-[44px] h-[44px] border border-border2 rounded-[10px] flex items-center justify-center mb-6">
                <Shield className="w-5 h-5 opacity-90" />
              </div>
              <h3 className="font-display text-[22px] font-bold mb-3 tracking-[-.02em]">Achieve Cyber Resilience</h3>
              <p className="text-[15px] text-muted2 leading-[1.65]">
                Stay ahead of risk. Train white-hat hackers to think like adversaries — proactively finding and patching vulnerabilities before malicious actors can exploit them.
              </p>
            </div>
          </div>

          <div className="mt-20 border-l-[3px] border-brand-red p-8 sm:px-10 py-8 bg-surface rounded-r-xl relative overflow-hidden reveal">
            <div className="absolute right-10 -top-5 font-display text-[200px] text-[rgba(200,16,46,0.05)] leading-none select-none pointer-events-none">
              &quot;
            </div>
            <p className="font-display text-[22px] font-bold leading-[1.4] tracking-[-.01em] max-w-[700px] relative">
              &quot;The lodestar of Ghana&apos;s digital sovereignty. We don&apos;t just find bugs — we forge the digital defenders of tomorrow.&quot;
            </p>
            <p className="font-mono text-[11px] text-muted mt-4 tracking-[0.1em]">
              — brCTF Organising Committee, 2026
            </p>
          </div>
        </div>
      </section>

      <Sponsors />
      {/* FOOTER */}
      <Footer />
    </>
  );
}
