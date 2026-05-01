import type { Metadata } from 'next';
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutClient from "@/components/AboutClient";

// HERO IMAGE
import Pic from "@/public/events/2025/IMG_1259.jpg";

export const metadata: Metadata = {
  title: 'About brCTF | Ghana\'s Premier Cybersecurity Competition',
  description: 'Learn about brCTF, Ghana\'s premier 24-hour cybersecurity competition. Discover our mission to forge digital defenders and build Ghana\'s cyber future.',
  keywords: 'about brCTF, cybersecurity mission, Ghana CTF, cyber talent, ethical hacking education',
};

export default function AboutUs() {

  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-[140px] pb-[80px]">
        {/* HERO */}
        <section className="px-8 lg:px-[60px] max-w-[1200px] mx-auto min-h-[50vh] flex flex-col justify-center relative overflow-hidden mb-16">
          <div className="hero-glow"></div>

          <div className="font-mono text-[11px] font-semibold text-brand-red-light tracking-[0.2em] uppercase mb-7 opacity-0 animate-[fadeUp_0.8s_0.2s_forwards]">
            About brCTF
            <span className="text-muted mx-2">·</span>
            Building Ghana&apos;s Cyber Future
          </div>

          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
            <div className="flex-1">
              <h1 className="font-display text-[clamp(44px,8vw,80px)] font-extrabold leading-[0.95] tracking-[-.04em] mb-6 opacity-0 animate-[fadeUp_0.8s_0.4s_forwards]">
                Forging the digital{" "}
                <span className="text-brand-red">defenders</span> of tomorrow.
              </h1>

              <p className="text-[18px] font-light text-muted2 max-w-[640px] leading-[1.6] mb-12 opacity-0 animate-[fadeUp_0.8s_0.6s_forwards]">
                brCTF is more than a competition. We are a national platform
                where students, professionals, and institutions come together
                to build practical cybersecurity capability for Ghana and the
                region.
              </p>
            </div>

            <div className="flex-1 w-full aspect-video bg-surface border border-border rounded-2xl relative overflow-hidden opacity-0 animate-[fadeUp_0.8s_0.8s_forwards]">
              <Image
                src={Pic}
                alt="CTF event"
                fill
                className="object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
            </div>
          </div>
        </section>

        <AboutClient />

        {/* MISSION SECTION */}
        <section className="px-8 lg:px-[60px] py-[80px] bg-surface border-t border-border" suppressHydrationWarning>
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal mb-12">
              <p className="font-mono text-[11px] text-brand-red-light tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
                Why We Exist
                <span className="block w-8 h-[1px] bg-brand-red/50"></span>
              </p>

              <h2 className="font-display text-[clamp(32px,5vw,50px)] font-extrabold tracking-[-.03em] leading-none max-w-[860px]">
                We close the gap between cybersecurity theory and real-world
                defense readiness.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
              <div className="reveal bg-black border border-border rounded-xl p-6 hover:border-brand-red/30 transition-colors duration-300">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand-red-light mb-3">
                  Mission
                </p>
                <h3 className="font-display text-[24px] font-bold mb-3">
                  Grow cyber talent
                </h3>
                <p className="text-muted2 leading-[1.65]">
                  Train and challenge the next generation of ethical hackers,
                  incident responders, and secure software builders through
                  practical, high-pressure learning.
                </p>
              </div>

              <div className="reveal reveal-delay-1 bg-black border border-border rounded-xl p-6 hover:border-brand-red/30 transition-colors duration-300">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand-red-light mb-3">
                  Vision
                </p>
                <h3 className="font-display text-[24px] font-bold mb-3">
                  Strengthen resilience
                </h3>
                <p className="text-muted2 leading-[1.65]">
                  Build a security-first culture across schools, startups,
                  enterprises, and public institutions so Ghana can better
                  prevent, detect, and respond to cyber threats.
                </p>
              </div>

              <div className="reveal reveal-delay-2 bg-black border border-border rounded-xl p-6 hover:border-brand-red/30 transition-colors duration-300">
                <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand-red-light mb-3">
                  Community
                </p>
                <h3 className="font-display text-[24px] font-bold mb-3">
                  Connect stakeholders
                </h3>
                <p className="text-muted2 leading-[1.65]">
                  Unite contestants, mentors, sponsors, academia, and industry
                  leaders to create pathways from competition to career impact.
                </p>
              </div>
            </div>

            <div className="reveal border border-border rounded-2xl bg-black p-7 lg:p-10">
              <p className="font-mono text-[11px] text-brand-red-light tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
                2026 Goals
                <span className="block w-8 h-[1px] bg-brand-red/50"></span>
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-muted2">
                <div>
                  <h4 className="font-display text-[22px] font-bold text-white mb-2">
                    Expand Participation
                  </h4>
                  <p className="leading-[1.65]">
                    Increase cross-university and cross-industry participation,
                    with stronger inclusion for first-time competitors and women
                    in cybersecurity.
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-[22px] font-bold text-white mb-2">
                    Deepen Technical Quality
                  </h4>
                  <p className="leading-[1.65]">
                    Deliver richer challenge tracks in web, reverse
                    engineering, digital forensics, cloud, and secure coding
                    with mentorship and post-event learning resources.
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-[22px] font-bold text-white mb-2">
                    Build Industry Pipeline
                  </h4>
                  <p className="leading-[1.65]">
                    Translate competition excellence into internships, job
                    opportunities, and collaborative projects with partners.
                  </p>
                </div>

                <div>
                  <h4 className="font-display text-[22px] font-bold text-white mb-2">
                    Grow National Awareness
                  </h4>
                  <p className="leading-[1.65]">
                    Position brCTF as Ghana&apos;s flagship cybersecurity learning
                    and innovation platform through year-round engagement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}