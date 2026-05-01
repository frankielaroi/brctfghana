import type { Metadata } from 'next';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import GalleryClient from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: 'Photo Gallery | brCTF Competition Highlights',
  description: 'Explore brCTF photo gallery showcasing moments from Ghana\'s premier cybersecurity competition. Browse photos from 2023, 2024, and 2025 events.',
  keywords: 'brCTF gallery, competition photos, cybersecurity event, Ghana CTF images',
};

export default function Gallery() {
  return (
    <>
      <Navbar />
      
      <main className="min-h-screen pt-[140px] pb-[80px]">
        <section className="px-8 lg:px-[60px] max-w-[1200px] mx-auto mb-16">
          <div className="font-mono text-[11px] font-semibold text-brand-red-light tracking-[0.2em] uppercase mb-7">
            Past Events
          </div>
          <h1 className="font-display text-[clamp(44px,8vw,80px)] lg:text-[clamp(56px,6vw,80px)] font-extrabold leading-[0.95] tracking-[-.04em] mb-6">
            Our <span className="text-brand-red">Gallery</span>.
          </h1>
          <p className="text-[18px] font-light text-muted2 max-w-[640px] leading-[1.6]">
            Take a look at the previous editions of brCTF. Moments of intense
            hacking, teamwork, and celebrations.
          </p>
          <Link
            href="/previous-champions"
            className="inline-flex mt-7 font-mono text-[12px] font-semibold text-white bg-brand-red px-5 py-2.5 rounded-md no-underline tracking-[0.05em] transition-all duration-200 hover:bg-[#a50d25] hover:-translate-y-[1px]"
          >
            View Previous Champions →
          </Link>
        </section>

        <GalleryClient />
      </main>

      <Footer />
    </>
  );
}