"use client";

import Image from "next/image";


const SPONSORS = [
    { name: "CSA", logoSrc: "/Logos/CSA LOGO 2 text .png", href: "#" },
    { name: "Darko Institute", logoSrc: "/Logos/Darko Institute Logo - _Original Colors.png", href: "#" },
    { name: "Deloitte", logoSrc: "https://vmduewscwfejlkfouqhn.supabase.co/storage/v1/object/public/testing/Deloitte.png", href: "#" },
    { name: "Direct Warranty", logoSrc: "/DirectWarranty.jpg", href: "#" },
    { name: "Data Systems", logoSrc: "/Logos/DSG LOGO.png", href: "#" },
    { name: "Kweku Tech", logoSrc: "/Logos/KwekuTech-logo-primary.png", href: "#" },
    { name: "OOSec", logoSrc: "/Logos/OOSEC-LOGO-TRANSPARENT-DARK (1).png", href: "#" },
    { name: "Resolve System Limited", logoSrc: "/Logos/Resolve Systems Limited.jpg", href: "#" },
    { name :"Dynamic Data Solutions", logoSrc: "/Logos/DDS.png", href: "#" },
    { name: "OffSec", logoSrc: "/Logos/OffSec_Tagline_White_Text.png", href: "https://www.offsec.com/" },
    { name: "echoCTF", logoSrc: "", href: "https://echoctf.red/" },
];

function LogoPlaceholder({ name }: { name: string }) {
    const initials = name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 3)
        .toUpperCase();

    return (
        <div className="w-full h-[56px] bg-surface rounded-lg border border-border flex items-center justify-center">
            <span className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
                {initials}
            </span>
        </div>
    );
}

export default function Sponsors() {
    return (
        <section
            id="sponsors"
            className="py-[80px] lg:py-[120px] px-8 lg:px-[60px] bg-black border-t border-border"
        >
            <div className="max-w-[1200px] mx-auto">
                {/* Header */}
                <div className="reveal mb-14">
                    <p className="font-mono text-[11px] text-brand-red-light tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
                        Partners & Sponsors
                        <span className="block w-8 h-[1px] bg-brand-red/50" />
                    </p>
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
                        <h2 className="font-display text-[clamp(36px,5vw,60px)] font-extrabold tracking-[-.03em] leading-none">
                            Backed by the<br />
                            <span className="text-brand-red">best.</span>
                        </h2>
                        <a href="mailto:info@brctfghana.com" className="btn-ghost self-start sm:self-auto shrink-0">
                            Become a Sponsor →
                        </a>
                    </div>
                </div>

                {/* Horizontal sponsor marquee */}
                <div className="mt-10 border border-border rounded-xl overflow-hidden relative bg-surface reveal">
                    <div className="absolute inset-0 flex items-center overflow-hidden">
                        <div className="marquee-track flex w-max gap-3 whitespace-nowrap py-4 px-2 will-change-transform">
                            {[...SPONSORS, ...SPONSORS].map((sponsor, index) => (
                                <a
                                    key={`${sponsor.name}-${index}`}
                                    href={sponsor.href !== "#" ? sponsor.href : undefined}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group shrink-0 w-[220px] h-[82px] bg-black border border-border rounded-lg px-3 py-2.5 flex items-center gap-3 transition-colors duration-300 hover:border-brand-red/40"
                                >
                                    {sponsor.logoSrc ? (
                                        <div className="relative w-[88px] h-[44px] shrink-0">
                                            <Image
                                                src={sponsor.logoSrc}
                                                alt={`${sponsor.name} logo`}
                                                fill
                                                className="object-contain"
                                                sizes="88px"
                                                unoptimized
                                            />
                                        </div>
                                    ) : (
                                        <div className="w-[88px] h-[44px] shrink-0">
                                            <LogoPlaceholder name={sponsor.name} />
                                        </div>
                                    )}
                                    <p className="font-mono text-[10px] text-muted2 tracking-[0.08em] uppercase group-hover:text-white transition-colors duration-200 whitespace-normal leading-[1.35]">
                                        {sponsor.name}
                                    </p>
                                </a>
                            ))}
                        </div>
                    </div>
                    <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-surface to-transparent pointer-events-none z-10" />
                    <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-surface to-transparent pointer-events-none z-10" />
                    <div className="h-[114px]"></div>
                </div>
                <style jsx>{`
                    .marquee-track {
                        animation: sponsors-marquee 36s linear infinite;
                    }

                    .marquee-track:hover {
                        animation-play-state: paused;
                    }

                    @keyframes sponsors-marquee {
                        from {
                            transform: translateX(0);
                        }
                        to {
                            transform: translateX(-50%);
                        }
                    }
                `}</style>
        </div>
    </section>
  );
}