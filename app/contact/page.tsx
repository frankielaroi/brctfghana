import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessagesSquare, Handshake, Mic } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/ngo/PageHero";
import Eyebrow from "@/components/ngo/Eyebrow";
import RevealObserver from "@/components/ngo/RevealObserver";
import { DISCORD_URL, EMAIL } from "@/lib/content";
import HeroPic from "@/public/JCE_9025.jpg";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with brCTF about free training, Girls in Cybersecurity, partnerships, sponsorship, or the brCTF 2026 competition.",
};

const CHANNELS = [
  { icon: Mail, title: "General enquiries", text: "Questions about our free training, the competition timeline, or rules.", action: EMAIL, href: `mailto:${EMAIL}` },
  { icon: Handshake, title: "Partnerships", text: "Fund a cohort, donate equipment, or sponsor brCTF 2026.", action: EMAIL, href: `mailto:${EMAIL}` },
  { icon: Mic, title: "Speak or teach", text: "Submit your research, run a workshop, or teach a training session.", action: EMAIL, href: `mailto:${EMAIL}` },
  { icon: MessagesSquare, title: "Community", text: "Chat with learners, mentors, and past competitors.", action: "Join our Discord", href: DISCORD_URL },
];

export default function Contact() {
  return (
    <>
      <Navbar />
      <RevealObserver />

      <main className="bg-cream text-ink">
        <PageHero
          eyebrow="Contact us"
          title={<>Let&apos;s <em className="accent !text-gold">talk.</em></>}
          intro="Whether you want to learn, teach, partner, or compete, our team would love to hear from you."
          image={HeroPic}
        />

        <section className="px-8 lg:px-[60px] py-[80px] lg:py-[120px]">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="reveal lg:col-span-5">
              <Eyebrow>Reach us directly</Eyebrow>
              <h2 className="font-display text-[clamp(32px,4.2vw,50px)] font-extrabold tracking-[-.03em] leading-[1.02] mb-8">
                We read every <em className="accent">message.</em>
              </h2>
              <div className="flex flex-col gap-3">
                {CHANNELS.map(({ icon: Icon, title, text, action, href }) => (
                  <a
                    key={title}
                    href={href}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-start gap-4 bg-paper border border-line rounded-2xl p-5 cursor-none transition-colors duration-200 hover:border-brand-red/40"
                  >
                    <span className="w-[44px] h-[44px] shrink-0 rounded-full bg-brand-red-dim text-brand-red flex items-center justify-center transition-colors duration-200 group-hover:bg-brand-red group-hover:text-white">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span>
                      <span className="block font-display text-[17px] font-bold tracking-[-.01em]">{title}</span>
                      <span className="block text-[14px] text-ink2 leading-[1.5] mb-1.5">{text}</span>
                      <span className="block font-mono text-[12px] font-semibold text-brand-red">{action}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="reveal reveal-delay-1 lg:col-span-7 bg-forest text-white rounded-2xl p-7 sm:p-10 shadow-[0_30px_80px_-30px_rgba(12,43,30,0.7)]">
              <h3 className="font-display text-[30px] font-extrabold tracking-[-.02em] mb-2">
                Send us a <em className="accent !text-gold">message</em>
              </h3>
              <p className="text-[14px] text-white/70 mb-7">
                Want to join a free training or become a partner? The{" "}
                <Link href="/get-involved" className="text-gold underline underline-offset-4 cursor-none">Get Involved</Link> page is the quickest route.
              </p>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
