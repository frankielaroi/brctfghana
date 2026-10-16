import Link from "next/link";

type CtaBandProps = {
  title: React.ReactNode;
  text: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string; external?: boolean };
};

// Closing call to action used at the foot of inner pages.
export default function CtaBand({ title, text, primary, secondary }: CtaBandProps) {
  return (
    <section className="bg-cream text-ink px-8 lg:px-[60px] pb-[80px] lg:pb-[110px]">
      <div className="reveal max-w-[1200px] mx-auto bg-forest text-white rounded-[28px] p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end relative overflow-hidden">
        <div className="absolute -right-10 -bottom-24 font-serif italic text-[280px] text-white/[0.05] leading-none select-none pointer-events-none" aria-hidden="true">
          brCTF
        </div>
        <div className="lg:col-span-8 relative">
          <h2 className="font-display text-[clamp(32px,4.6vw,56px)] font-extrabold tracking-[-.035em] leading-[1] mb-4">{title}</h2>
          <p className="text-[17px] text-white/75 leading-[1.65] max-w-[560px]">{text}</p>
        </div>
        <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end relative">
          <Link href={primary.href} className="btn-primary">
            {primary.label} →
          </Link>
          {secondary &&
            (secondary.external ? (
              <a href={secondary.href} target="_blank" rel="noopener noreferrer" className="btn-ghost !text-white/85 !border-white/30 hover:!border-white/70">
                {secondary.label}
              </a>
            ) : (
              <Link href={secondary.href} className="btn-ghost !text-white/85 !border-white/30 hover:!border-white/70">
                {secondary.label}
              </Link>
            ))}
        </div>
      </div>
    </section>
  );
}
