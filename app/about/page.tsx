import type { Metadata } from 'next';
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutClient from "@/components/AboutClient";

// HERO IMAGE
import Pic from "@/public/events/2025/IMG_1259.jpg";
import Sponsors from '@/components/sponsors';

export const metadata: Metadata = {
  title: 'About brCTF | Ghana\'s Premier Cybersecurity Competition',
  description: 'Learn about brCTF, Ghana\'s premier 24-hour cybersecurity competition. Discover our mission to forge digital defenders and build Ghana\'s cyber future.',
  keywords: 'about brCTF, cybersecurity mission, Ghana CTF, cyber talent, ethical hacking education',
};

export default function AboutUs() {

  return (
    <>
      <Navbar />

      <main className="min-h-screen pb-[80px]">
        {/* HERO */}
        <section className="relative min-h-[86vh] lg:min-h-[660px] flex items-center overflow-hidden mb-16">
          {/* Background photo */}
          <Image
            src={Pic}
            alt="brCTF competitors at the 2025 competition in Accra"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[68%_center]"
            placeholder="blur"
          />

          {/* Brand overlay stack: darken, fade left for legibility, red tint, blend into page */}
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(90deg,#0A0A0B_0%,rgba(10,10,11,0.94)_34%,rgba(10,10,11,0.62)_62%,rgba(10,10,11,0.3)_100%)]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_12%_30%,rgba(200,16,46,0.22)_0%,transparent_70%)]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-black/40 lg:bg-black/15"
          />
          {/* On narrow screens the text stacks over the subject, so scrim vertically instead */}
          <div
            aria-hidden
            className="absolute inset-0 lg:hidden bg-[linear-gradient(180deg,rgba(10,10,11,0.8)_0%,rgba(10,10,11,0.55)_45%,rgba(10,10,11,0.9)_100%)]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(to_top,#0A0A0B_0%,rgba(10,10,11,0.35)_18%,transparent_45%)]"
          />

          {/* Content */}
          <div className="relative z-10 w-full max-w-[1200px] mx-auto px-8 lg:px-[60px] pt-[150px] pb-[70px]">
            <div className="font-mono text-[11px] font-semibold text-brand-red-light tracking-[0.2em] uppercase mb-7 opacity-0 animate-[fadeUp_0.8s_0.2s_forwards]">
              About brCTF
              <span className="text-muted2 mx-2">&mdash;</span>
              Building Ghana&apos;s Cyber Future
            </div>

            <h1 className="font-display text-[clamp(44px,8vw,80px)] font-extrabold leading-[0.95] tracking-[-.04em] mb-7 max-w-[640px] opacity-0 animate-[fadeUp_0.8s_0.4s_forwards]">
              Forging the digital{" "}
              <span className="text-brand-red">defenders</span> of tomorrow.
            </h1>

            <p className="text-[18px] font-light text-muted2 max-w-[560px] leading-[1.6] mb-9 opacity-0 animate-[fadeUp_0.8s_0.6s_forwards]">
              brCTF (Break the Code CTF) is Ghana&apos;s premier 24-hour cybersecurity competition, focused on developing practical, real-world security skills and strengthening the country&apos;s growing cyber ecosystem.
            </p>

            <div className="flex flex-wrap items-center gap-4 opacity-0 animate-[fadeUp_0.8s_0.8s_forwards]">
              <a
                href="https://brctf.africa/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Register your team
              </a>
              <a href="#origin-story" className="btn-ghost">
                Read our story
              </a>
            </div>
          </div>
        </section>

        <AboutClient />

        {/* WHY BRCTF EXISTS */}
        <section className="px-8 lg:px-[60px] py-[80px] border-t border-border/60">
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal max-w-[900px]">
              <p className="font-mono text-[11px] text-brand-red-light tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
                Why brCTF Exists
                <span className="block w-8 h-[1px] bg-brand-red/50"></span>
              </p>

              <h2 className="font-display text-[clamp(30px,4.5vw,48px)] font-extrabold tracking-[-.03em] leading-none mb-6">
                Closing the gap between theory and real-world cybersecurity practice.
              </h2>

              <p className="text-[17px] font-light text-muted2 leading-[1.7] mb-5">
                As the digital landscape continues to expand, the demand for skilled cybersecurity professionals continues to grow. Traditional learning paths often emphasize theory, leaving a gap in practical, real-world application.
              </p>

              <p className="text-[17px] font-light text-muted2 leading-[1.7]">
                brCTF was established to help close this gap by providing an environment where participants can apply their knowledge, solve realistic challenges, and develop the critical thinking skills required in modern cybersecurity roles.
              </p>

              <p className="text-[17px] font-light text-muted2 leading-[1.7] mt-5">
                Since its inception, brCTF has grown into a recognized platform for identifying and developing cybersecurity talent, while encouraging continuous learning and collaboration within the industry.
              </p>
            </div>
          </div>
        </section>

        {/* ORIGIN STORY */}
        <section id="origin-story" className="px-8 lg:px-[60px] py-[80px] bg-surface border-t border-border scroll-mt-[82px]">
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal mb-12">
              <p className="font-mono text-[11px] text-brand-red-light tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
                Origin Story
                <span className="block w-8 h-[1px] bg-brand-red/50"></span>
              </p>
              <h2 className="font-display text-[clamp(32px,5vw,50px)] font-extrabold tracking-[-.03em] leading-none max-w-[860px] mb-5">
                Built in Ghana to turn cybersecurity theory into operational readiness.
              </h2>
              <p className="text-[17px] font-light text-muted2 leading-[1.7] max-w-[900px]">
                brCTF was launched by the brCTF Organising Committee as a Ghana-first platform to solve a practical problem: capable learners were graduating with theory, but not enough live, hands-on experience for modern attack and defense environments.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="reveal bg-black border border-border rounded-xl p-6">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand-red-light mb-3">Why It Started</p>
                <p className="text-muted2 leading-[1.65]">
                  To close the gap between classroom knowledge and the real workflows required in security operations and offensive testing.
                </p>
              </div>
              <div className="reveal reveal-delay-1 bg-black border border-border rounded-xl p-6">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand-red-light mb-3">Who Started It</p>
                <p className="text-muted2 leading-[1.65]">
                  The brCTF Organising Committee, in collaboration with academia and industry contributors across Ghana's cyber ecosystem.
                </p>
              </div>
              <div className="reveal reveal-delay-2 bg-black border border-border rounded-xl p-6">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand-red-light mb-3">Problem Being Solved</p>
                <p className="text-muted2 leading-[1.65]">
                  Building a stronger national cybersecurity talent pipeline with practical challenge exposure, teamwork, and incident-style decision making.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CREDIBILITY SIGNALS */}
      <Sponsors />

        {/* WHAT MAKES BRCTF DIFFERENT */}
        <section className="px-8 lg:px-[60px] py-[80px] bg-surface border-t border-border">
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal mb-12">
              <p className="font-mono text-[11px] text-brand-red-light tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
                What Makes brCTF Different
                <span className="block w-8 h-[1px] bg-brand-red/50"></span>
              </p>
              <h2 className="font-display text-[clamp(32px,5vw,50px)] font-extrabold tracking-[-.03em] leading-none max-w-[900px]">
                Not just another CTF. A Ghana-focused cyber capacity engine.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="reveal bg-black border border-border rounded-xl p-6">
                <h3 className="font-display text-[24px] font-bold mb-3">Ghana-First Focus</h3>
                <p className="text-muted2 leading-[1.65]">
                  Local context, local talent development, and local impact aligned with Ghana's digital resilience priorities.
                </p>
              </div>
              <div className="reveal reveal-delay-1 bg-black border border-border rounded-xl p-6">
                <h3 className="font-display text-[24px] font-bold mb-3">National Talent Pipeline</h3>
                <p className="text-muted2 leading-[1.65]">
                  A practical bridge from student learning to professional capability through repeated, measurable challenge exposure.
                </p>
              </div>
              <div className="reveal reveal-delay-2 bg-black border border-border rounded-xl p-6">
                <h3 className="font-display text-[24px] font-bold mb-3">Industry Integration</h3>
                <p className="text-muted2 leading-[1.65]">
                  Sponsors, mentors, and partner organizations are integrated into the ecosystem that surrounds the competition.
                </p>
              </div>
              <div className="reveal reveal-delay-3 bg-black border border-border rounded-xl p-6">
                <h3 className="font-display text-[24px] font-bold mb-3">Real-World Simulation</h3>
                <p className="text-muted2 leading-[1.65]">
                  Full compromise paths and live defense response scenarios train participants for modern attack and defense realities.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* MISSION SECTION */}
        <section className="px-8 lg:px-[60px] py-[80px] bg-surface border-t border-border" suppressHydrationWarning>
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal mb-12">
              <p className="font-mono text-[11px] text-brand-red-light tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
                What We Do
                <span className="block w-8 h-[1px] bg-brand-red/50"></span>
              </p>

              <h2 className="font-display text-[clamp(32px,5vw,50px)] font-extrabold tracking-[-.03em] leading-none max-w-[860px]">
                Hands-on challenges that mirror modern attack and defense environments.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
              <div className="reveal bg-black border border-border rounded-xl p-6 hover:border-brand-red/30 transition-colors duration-300">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand-red-light mb-3">
                  Full-System Exploitation
                </p>
                <h3 className="font-display text-[24px] font-bold mb-3">
                  Boot2Root
                </h3>
                <p className="text-muted2 leading-[1.65]">
                  Participants progress through complete attack paths, from initial foothold to privilege escalation, simulating real-world compromise scenarios.
                </p>
              </div>

              <div className="reveal reveal-delay-1 bg-black border border-border rounded-xl p-6 hover:border-brand-red/30 transition-colors duration-300">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand-red-light mb-3">
                  Dynamic Environment
                </p>
                <h3 className="font-display text-[24px] font-bold mb-3">
                  Attack & Defend
                </h3>
                <p className="text-muted2 leading-[1.65]">
                  Red teams actively exploit systems while blue teams monitor, analyze logs, and respond in real time — realistic incident response training.
                </p>
              </div>
            </div>

            <div className="reveal border border-border rounded-2xl bg-black p-7 lg:p-10 mb-16">
              <p className="font-mono text-[11px] text-brand-red-light tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
                Supporting Challenge Categories
                <span className="block w-8 h-[1px] bg-brand-red/50"></span>
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {[
                  "Web Security",
                  "Reverse Engineering",
                  "Digital Forensics",
                  "Cryptography",
                  "Network Security"
                ].map((category) => (
                  <div key={category} className="bg-surface border border-border rounded-lg p-4 text-center">
                    <p className="text-muted2 font-mono text-[12px] tracking-[0.08em]">{category}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal border border-border rounded-2xl bg-black p-7 lg:p-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand-red-light mb-3">
                    Mission
                  </p>
                  <h4 className="font-display text-[22px] font-bold text-white mb-2">
                    Empower Through Practice
                  </h4>
                  <p className="text-muted2 leading-[1.65]">
                    To empower individuals with practical cybersecurity skills and create opportunities for growth, innovation, and collaboration within Ghana's technology landscape.
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand-red-light mb-3">
                    Vision
                  </p>
                  <h4 className="font-display text-[22px] font-bold text-white mb-2">
                    Ghana as a Hub
                  </h4>
                  <p className="text-muted2 leading-[1.65]">
                    To establish Ghana as a leading hub for cybersecurity excellence in Africa by continuously developing skilled professionals capable of securing modern digital infrastructure.
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand-red-light mb-3">
                    Impact
                  </p>
                  <h4 className="font-display text-[22px] font-bold text-white mb-2">
                    Building Resilience
                  </h4>
                  <p className="text-muted2 leading-[1.65]">
                    Providing practical skill development platforms, encouraging academia-industry collaboration, and supporting career pathways into cybersecurity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHAT SETS BRCTF APART */}
        <section className="px-8 lg:px-[60px] py-[80px]">
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal mb-12">
              <p className="font-mono text-[11px] text-brand-red-light tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
                What Sets brCTF Apart
                <span className="block w-8 h-[1px] bg-brand-red/50"></span>
              </p>

              <h2 className="font-display text-[clamp(32px,5vw,50px)] font-extrabold tracking-[-.03em] leading-none max-w-[860px] mb-8">
                Built around relevance, quality, and real-world impact.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="reveal bg-surface border border-border rounded-xl p-8 hover:border-brand-red/30 transition-colors duration-300">
                <h3 className="font-display text-[20px] font-bold mb-3 text-brand-red">Practical Approach</h3>
                <p className="text-muted2 leading-[1.65]">
                  Strong emphasis on realistic scenarios and hands-on learning that directly translates to job readiness.
                </p>
              </div>

              <div className="reveal reveal-delay-1 bg-surface border border-border rounded-xl p-8 hover:border-brand-red/30 transition-colors duration-300">
                <h3 className="font-display text-[20px] font-bold mb-3 text-brand-red">Community Focus</h3>
                <p className="text-muted2 leading-[1.65]">
                  Encouraging knowledge sharing and collaboration between participants, mentors, and industry professionals.
                </p>
              </div>

              <div className="reveal reveal-delay-2 bg-surface border border-border rounded-xl p-8 hover:border-brand-red/30 transition-colors duration-300">
                <h3 className="font-display text-[20px] font-bold mb-3 text-brand-red">National Relevance</h3>
                <p className="text-muted2 leading-[1.65]">
                  Supporting Ghana's broader cybersecurity goals and contributing to Africa's digital defense capacity.
                </p>
              </div>

              <div className="reveal reveal-delay-3 bg-surface border border-border rounded-xl p-8 hover:border-brand-red/30 transition-colors duration-300">
                <h3 className="font-display text-[20px] font-bold mb-3 text-brand-red">Continuous Improvement</h3>
                <p className="text-muted2 leading-[1.65]">
                  Each edition builds on the last to raise standards, challenge complexity, and participant experience.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* EDITIONS */}
        <section className="px-8 lg:px-[60px] py-[80px] bg-surface border-t border-border">
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal mb-12">
              <p className="font-mono text-[11px] text-brand-red-light tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
                Our Journey
                <span className="block w-8 h-[1px] bg-brand-red/50"></span>
              </p>

              <h2 className="font-display text-[clamp(32px,5vw,50px)] font-extrabold tracking-[-.03em] leading-none max-w-[860px]">
                brCTF Editions
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { year: "2023", name: "First Edition", desc: "Where it all began — Ghana's inaugural CTF competition." },
                { year: "2024", name: "King Agorkoli Version", desc: "Building on momentum with expanded challenges and participation." },
                { year: "2025", name: "Osagyefo Version", desc: "Strengthening excellence with refined technical quality." },
                { year: "2026", name: "Black Star Edition", desc: "Engineering excellence for Ghana — our most ambitious year." }
              ].map((edition) => (
                <div
                  key={edition.year}
                  className="reveal bg-black border border-border rounded-xl p-6 hover:border-brand-red/30 transition-colors duration-300"
                >
                  <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand-red mb-2">
                    {edition.year}
                  </p>
                  <h3 className="font-display text-[20px] font-bold text-white mb-2">
                    {edition.name}
                  </h3>
                  <p className="text-muted2 text-[14px] leading-[1.6]">
                    {edition.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LOOKING AHEAD */}
        <section className="px-8 lg:px-[60px] py-[80px]">
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal border-l-[3px] border-brand-red p-8 sm:px-10 py-8 bg-surface rounded-r-xl relative overflow-hidden">
              <div className="absolute right-10 -top-5 font-display text-[200px] text-[rgba(200,16,46,0.05)] leading-none select-none pointer-events-none">
                &quot;
              </div>
              <p className="font-display text-[28px] font-bold leading-[1.4] tracking-[-.01em] max-w-[900px] relative mb-4">
                brCTF continues to play a role in developing cybersecurity capacity in Ghana by fostering talent, encouraging innovation, and building a resilient community prepared to meet evolving digital challenges.
              </p>
              <p className="font-mono text-[11px] text-muted tracking-[0.1em]">
                brCTF — Break the Code CTF — Ghana
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}