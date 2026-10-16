import Image, { type StaticImageData } from "next/image";

type PageHeroProps = {
  eyebrow: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  image?: StaticImageData;
  imagePosition?: string;
  children?: React.ReactNode;
};

// Forest-green page header shared by every inner page.
export default function PageHero({ eyebrow, title, intro, image, imagePosition = "object-center", children }: PageHeroProps) {
  return (
    <section className="relative bg-forest text-white overflow-hidden">
      {image && (
        <>
          <Image
            src={image}
            alt=""
            fill
            priority
            placeholder="blur"
            className={`object-cover opacity-40 kenburns ${imagePosition}`}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/90 to-forest/40"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-forest via-transparent to-black/50"></div>
        </>
      )}

      <div className="relative max-w-[1200px] mx-auto px-8 lg:px-[60px] pt-[150px] lg:pt-[200px] pb-[72px] lg:pb-[96px]">
        <div className="font-mono text-[11px] font-semibold text-gold tracking-[0.2em] uppercase mb-6 flex items-center gap-3 opacity-0 animate-[fadeUp_0.8s_0.15s_forwards]">
          <span className="block w-8 h-[1px] bg-gold/60"></span>
          {eyebrow}
        </div>
        <h1 className="font-display text-[clamp(42px,6.4vw,80px)] font-extrabold leading-[0.98] tracking-[-.04em] mb-6 max-w-[900px] opacity-0 animate-[fadeUp_0.8s_0.3s_forwards]">
          {title}
        </h1>
        <div className="text-[17px] sm:text-[18px] font-light text-white/80 max-w-[640px] leading-[1.7] opacity-0 animate-[fadeUp_0.8s_0.45s_forwards]">
          {intro}
        </div>
        {children && (
          <div className="flex flex-wrap items-center gap-4 mt-9 opacity-0 animate-[fadeUp_0.8s_0.6s_forwards]">{children}</div>
        )}
      </div>
    </section>
  );
}
