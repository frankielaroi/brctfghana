import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GraduationCap, Trophy, HeartHandshake, Award } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Eyebrow from "@/components/ngo/Eyebrow";
import CtaBand from "@/components/ngo/CtaBand";
import RevealObserver from "@/components/ngo/RevealObserver";
import { GIRLS_PILLARS, TRAININGS } from "@/lib/content";
import WomenInTech from "@/public/IMG_1610.jpg";

export const metadata: Metadata = {
  title: "Girls in Cybersecurity",
  description:
    "Girls in Cybersecurity is brCTF's core mission: free training, mentorship, and a place on the stage for girls and young women across Ghana.",
};

const WHAT_WE_DO = [
  {
    icon: GraduationCap,
    title: "Free training, first",
    text: "Every brCTF programme, from computers and CCTV to drones and cybersecurity, is open to girls and young women at no cost.",
  },
  {
    icon: HeartHandshake,
    title: "Mentorship",
    text: "Dedicated mentorship sessions connect newcomers with people who have walked the path, so no one learns alone.",
  },
  {
    icon: Trophy,
    title: "A place in the arena",
    text: "Inclusive team-building support helps girls form teams, compete in brCTF, and lead them.",
  },
  {
    icon: Award,
    title: "Recognition",
    text: "At brCTF 2025, a Most Valuable Player award was presented to the top female competitor. Excellence gets seen.",
  },
];

const GIRLS_PHOTOS = [
  { src: "/events/2026/girls-1.jpg", alt: "A young woman speaking into a microphone at her laptop during the brCTF 2026 competition." },
  { src: "/events/2026/girls-2.jpg", alt: "A participant in a cap and glasses asking a question with a microphone at brCTF 2026." },
  { src: "/events/2026/girls-3.jpg", alt: "A woman smiling in the audience at the brCTF 2026 conference." },
  { src: "/events/2026/girls-4.jpg", alt: "A competitor focused on her laptop, covered in stickers, at brCTF 2026." },
  { src: "/events/2026/girls-5.jpg", alt: "A woman in a yellow top listening during the brCTF 2026 conference." },
  { src: "/events/2026/girls-6.jpg", alt: "A competitor with braided hair watching the action at brCTF 2026." },
];

const HELP = [
  { title: "Sponsor a girl's place", text: "Fund training places, equipment, or transport so more girls can take part." },
  { title: "Become a mentor", text: "Give an hour a month to guide a learner through her first steps in technology." },
  { title: "Bring us to your school", text: "Invite brCTF to speak to students and open the door to free training." },
];

export default function GirlsInCybersecurity() {
  return (
    <>
      <Navbar />
      <RevealObserver />

      <main className="bg-cream text-ink">
        {/* HERO */}
        <section className="relative bg-forest text-white overflow-hidden">
          <Image
            src={WomenInTech}
            alt="Two women at brCTF 2025, one presenting the other with a trophy on stage."
            fill
            priority
            placeholder="blur"
            className="object-cover object-[50%_22%] kenburns"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/75 to-forest/10"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-forest/80 via-transparent to-transparent"></div>

          <div className="relative max-w-[1200px] mx-auto px-8 lg:px-[60px] min-h-[100svh] flex flex-col justify-end pt-[200px] pb-[72px] lg:pb-[96px]">
            <div className="font-mono text-[11px] font-semibold text-gold tracking-[0.2em] uppercase mb-6 flex items-center gap-3 opacity-0 animate-[fadeUp_0.8s_0.15s_forwards]">
              <span className="block w-8 h-[1px] bg-gold/60"></span>
              Our core mission
            </div>
            <h1 className="font-display text-[clamp(56px,10vw,144px)] font-extrabold tracking-[-.05em] leading-[0.9] mb-7">
              <span className="line-mask"><span className="line-inner">Girls in</span></span>
              <span className="line-mask"><span className="line-inner [animation-delay:0.25s]"><em className="accent !text-gold">Cybersecurity.</em></span></span>
            </h1>
            <p className="font-serif italic text-[clamp(24px,3vw,38px)] text-white/90 leading-[1.2] max-w-[720px] mb-6 opacity-0 animate-[fadeUp_0.8s_0.6s_forwards]">
              Ghana cannot be defended by half its talent.
            </p>
            <p className="text-[17px] text-white/80 leading-[1.7] max-w-[620px] mb-9 opacity-0 animate-[fadeUp_0.8s_0.7s_forwards]">
              Girls in Cybersecurity is not a side project. It is the reason we exist. We put girls and young women at the centre of our free training, our competition, and our stage, and we will not stop until the room looks like Ghana.
            </p>
            <div className="flex flex-wrap gap-4 opacity-0 animate-[fadeUp_0.8s_0.8s_forwards]">
              <Link href="/get-involved" className="btn-primary">Join Girls in Cyber →</Link>
              <Link href="/training" className="btn-ghost !text-white/85 !border-white/30 hover:!border-white/70">See the free training</Link>
            </div>
          </div>
        </section>

        {/* PROMISE */}
        <section className="px-8 lg:px-[60px] py-[80px] lg:py-[120px] bg-paper">
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal mb-12 lg:mb-14 max-w-[820px]">
              <Eyebrow>Our promise</Eyebrow>
              <h2 className="font-display text-[clamp(34px,4.8vw,60px)] font-extrabold tracking-[-.03em] leading-[1.02]">
                Three things every girl gets from <em className="accent">brCTF.</em>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {GIRLS_PILLARS.map(({ title, text }, i) => (
                <div key={title} className={`reveal ${i ? `reveal-delay-${i}` : ""} rounded-2xl p-8 ${i === 0 ? "bg-forest text-white" : "bg-cream"}`}>
                  <p className={`font-serif italic text-[56px] leading-none mb-6 ${i === 0 ? "text-gold" : "text-brand-red"}`}>0{i + 1}</p>
                  <h3 className="font-display text-[24px] font-bold tracking-[-.02em] mb-3">{title}</h3>
                  <p className={`text-[15px] leading-[1.65] ${i === 0 ? "text-white/75" : "text-ink2"}`}>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHAT WE DO */}
        <section className="px-8 lg:px-[60px] py-[80px] lg:py-[120px]">
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal mb-12">
              <Eyebrow>What we do</Eyebrow>
              <h2 className="font-display text-[clamp(34px,4.6vw,56px)] font-extrabold tracking-[-.03em] leading-none">
                From first lesson to <em className="accent">centre stage.</em>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {WHAT_WE_DO.map(({ icon: Icon, title, text }, i) => (
                <div key={title} className={`reveal ${i ? `reveal-delay-${i}` : ""} bg-paper border border-line rounded-2xl p-7`}>
                  <span className="w-[52px] h-[52px] rounded-full bg-brand-red-dim text-brand-red flex items-center justify-center mb-7">
                    <Icon className="w-[22px] h-[22px]" />
                  </span>
                  <h3 className="font-display text-[20px] font-bold tracking-[-.02em] mb-3">{title}</h3>
                  <p className="text-[15px] text-ink2 leading-[1.6]">{text}</p>
                </div>
              ))}
            </div>

            <div className="reveal mt-12 rounded-2xl bg-paper border border-line p-7 sm:p-9">
              <p className="font-mono text-[11px] font-semibold text-brand-red tracking-[0.18em] uppercase mb-5">Free programmes open to girls and young women</p>
              <ul className="flex flex-wrap gap-2.5 list-none">
                {TRAININGS.map(({ icon: Icon, name }) => (
                  <li key={name} className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2.5 text-[14px] font-semibold">
                    <Icon className="w-4 h-4 text-brand-red" />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* IN THE ROOM */}
        <section className="px-8 lg:px-[60px] pb-[80px] lg:pb-[120px]">
          <div className="max-w-[1200px] mx-auto">
            <div className="reveal mb-10 max-w-[720px]">
              <Eyebrow>In the room</Eyebrow>
              <h2 className="font-display text-[clamp(34px,4.6vw,56px)] font-extrabold tracking-[-.03em] leading-none">
                Girls at brCTF <em className="accent">2026.</em>
              </h2>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {GIRLS_PHOTOS.map(({ src, alt }, i) => (
                <div key={src} className={`reveal ${i % 3 ? `reveal-delay-${i % 3}` : ""} group relative overflow-hidden rounded-2xl bg-ink aspect-[3/4]`}>
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW TO HELP */}
        <section className="px-8 lg:px-[60px] py-[80px] lg:py-[120px] bg-forest text-white">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="reveal lg:col-span-5">
              <Eyebrow onDark>Stand with her</Eyebrow>
              <h2 className="font-display text-[clamp(34px,4.6vw,56px)] font-extrabold tracking-[-.03em] leading-[1.02] mb-5">
                Every girl you reach reaches <em className="accent !text-gold">others.</em>
              </h2>
              <p className="text-[17px] text-white/75 leading-[1.7]">
                The girls we train today become the mentors, founders, and defenders who bring the next generation through the door.
              </p>
            </div>
            <ol className="lg:col-span-7 list-none border-t border-white/15">
              {HELP.map(({ title, text }, i) => (
                <li key={title} className={`reveal ${i ? `reveal-delay-${i}` : ""} grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 border-b border-white/15 py-7`}>
                  <span className="font-serif italic text-[40px] text-gold leading-none row-span-2">0{i + 1}</span>
                  <h3 className="font-display text-[22px] font-bold tracking-[-.02em]">{title}</h3>
                  <p className="text-[15px] text-white/70 leading-[1.6]">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="pt-[80px] lg:pt-[110px]">
          <CtaBand
            title={<>Help us make the room look like <em className="accent !text-gold">Ghana.</em></>}
            text="Join as a learner, a mentor, or a partner. Every girl who gets a free place moves the whole country forward."
            primary={{ label: "Get Involved", href: "/get-involved" }}
            secondary={{ label: "Partner With Us", href: "/partners" }}
          />
        </div>
      </main>

      <Footer />
    </>
  );
}
