import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GalleryClient from "@/components/GalleryClient";
import PageHero from "@/components/ngo/PageHero";
import CtaBand from "@/components/ngo/CtaBand";
import RevealObserver from "@/components/ngo/RevealObserver";
import HeroPic from "@/public/events/2025/event-2.jpg";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Moments from every edition of brCTF: the competition, the conference, and the community behind Ghana's cybersecurity movement, 2023 to 2025.",
};

export default function Gallery() {
  return (
    <>
      <Navbar />
      <RevealObserver />

      <main className="bg-cream text-ink">
        <PageHero
          eyebrow="Our gallery"
          title={<>Many faces. One <em className="accent !text-gold">family.</em></>}
          intro="Year after year, the room gets fuller. First-timers sit beside veterans, students beside seasoned professionals, rivals beside friends. This is what Ghana's cyber community looks like."
          image={HeroPic}
        >
          <Link href="/previous-champions" className="btn-primary">Hall of Fame →</Link>
        </PageHero>

        <GalleryClient />

        <CtaBand
          title={<>Be in next year&apos;s <em className="accent !text-gold">photos.</em></>}
          text="Join a free training, volunteer at brCTF 2026, or bring your team to the arena in October."
          primary={{ label: "Get Involved", href: "/get-involved" }}
          secondary={{ label: "Free Training", href: "/training" }}
        />
      </main>

      <Footer />
    </>
  );
}
