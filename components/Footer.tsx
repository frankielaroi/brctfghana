import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border px-8 lg:px-[60px] py-[48px] lg:pt-[60px] pb-[40px]">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col lg:flex-row items-start justify-between mb-12 gap-10">
          <div className="max-w-[360px]">
            <div className="flex items-center gap-2.5 mb-6 text-white h-[72px] w-auto">
              <Image src="/brctf-logo.png" alt="brCTF Logo" width={120} height={60} className="object-contain" />
            </div>
            <p className="text-[14px] text-muted leading-[1.6]">
              brCTF (Break the Code: Capture the Flag) is a Ghanaian NGO offering free, hands-on technology and cybersecurity training, with girls and young women at the heart of our mission.
            </p>
            <p className="text-[14px] text-muted2 mt-5">
              <a href="mailto:info@brctfghana.com" className="nav-link-hover">info@brctfghana.com</a>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-10 lg:gap-16">
            <div>
              <h4 className="font-mono text-[10px] text-muted tracking-[0.15em] uppercase mb-4">Navigate</h4>
              <ul className="space-y-2.5">
                {[
                  {name: "About Us", href: "/about"},
                  {name: "Free Training", href: "/training"},
                  {name: "Girls in Cybersecurity", href: "/girls-in-cybersecurity"},
                  {name: "brCTF 2026", href: "/competition"},
                  {name: "Hall of Fame", href: "/previous-champions"},
                  {name: "Gallery", href: "/gallery"},
                ].map(l => (
                  <li key={l.name}>
                    <Link href={l.href} className="text-[14px] text-muted2 nav-link-hover">
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[10px] text-muted tracking-[0.15em] uppercase mb-4">Get Involved</h4>
              <ul className="space-y-2.5">
                <li><a href="https://brctf.africa/" target="_blank" rel="noopener noreferrer" className="text-[14px] text-muted2 nav-link-hover">Register</a></li>
                <li><Link href="/get-involved" className="text-[14px] text-muted2 nav-link-hover">Join a Training</Link></li>
                <li><Link href="/partners" className="text-[14px] text-muted2 nav-link-hover">Partners &amp; Sponsors</Link></li>
                <li><Link href="/get-involved" className="text-[14px] text-muted2 nav-link-hover">Volunteer</Link></li>
                <li><Link href="/contact" className="text-[14px] text-muted2 nav-link-hover">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[10px] text-muted tracking-[0.15em] uppercase mb-4">Event Details</h4>
              <ul className="space-y-2.5">
                <li className="text-[14px] text-muted2">Oct 22–24, 2026</li>
                <li className="text-[14px] text-muted2">Kobi&apos;s Event Centre</li>
                <li className="text-[14px] text-muted2">Accra, Ghana</li>
                <li className="text-[14px] text-muted2">The Black Star Edition</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[11px] text-muted tracking-[0.05em] text-center sm:text-left">
            © 2026 brCTF. Organised by the brCTF Team. All rights reserved.
          </p>
          <p className="font-display text-[14px] font-semibold text-white/80">No one secures a nation alone.</p>
          <div className="flex gap-4">
            {[
              { name: "Twitter", href: "https://x.com/brctf" },
              { name: "LinkedIn", href: "https://www.linkedin.com/company/brctf/" },
              { name: "Discord", href: "https://discord.gg/CdcXNSmcNv" },
            ].map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] text-muted tracking-[0.05em] transition-colors duration-200 hover:text-brand-red-light cursor-none"
              >
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}