import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";

export default function Gallery() {
  const galleryItems = [
    {
      title: "Opening Ceremony",
      src: "/images/gallery-opening-ceremony.jpg",
      alt: "Wide stage shot with event branding, spotlight beams, and the host welcoming teams before kickoff.",
      description: "A wide stage shot with event branding, spotlight beams, and the host welcoming teams before kickoff.",
    },
    {
      title: "Live Competition Floor",
      src: "/images/gallery-live-floor.jpg",
      alt: "Rows of participants intensely focused on laptops, with colorful terminal screens lighting the room.",
      description: "Rows of participants intensely focused on laptops, with colorful terminal screens lighting the room.",
    },
    {
      title: "Team Collaboration",
      src: "/images/gallery-team-collaboration.jpg",
      alt: "Close-up of teammates brainstorming on paper and whiteboards while one member codes.",
      description: "A close-up of teammates brainstorming on paper and whiteboards while one member codes.",
    },
    {
      title: "Mentor Session",
      src: "/images/gallery-mentor-session.jpg",
      alt: "Industry mentors guiding students at a help desk with practical exploitation and defense walkthroughs.",
      description: "Industry mentors guiding students at a help desk, showing practical exploitation and defense tips.",
    },
    {
      title: "Prize Awards",
      src: "/images/gallery-prize-awards.jpg",
      alt: "Winning teams lifting trophies and medals on stage while the audience applauds.",
      description: "Winners lifting trophies and medals on stage while the audience applauds in the background.",
    },
    {
      title: "Community Moment",
      src: "/images/gallery-community-moment.jpg",
      alt: "Post-event networking moment with participants, sponsors, and organizers taking group photos.",
      description: "A relaxed networking scene after the event with participants, sponsors, and organizers taking photos.",
    },
  ];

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
            Take a look at the previous editions of brCTF. Moments of intense hacking, teamwork, and celebrations.
          </p>
        </section>

        <section className="px-8 lg:px-[60px] max-w-[1200px] mx-auto py-16">
          {/* Image slots with copy so you know what to upload in each card */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item) => (
              <div 
                key={item.title}
                className="aspect-square bg-surface border border-border rounded-xl transition-colors duration-300 hover:border-brand-red/30 relative overflow-hidden"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent"></div>
                <div className="absolute inset-x-0 bottom-0 z-10 p-5 text-left">
                  <h3 className="font-display text-[18px] font-bold tracking-[-.02em] mb-2 text-white">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-muted2 leading-[1.6] mb-2">{item.description}</p>
                  <p className="font-mono text-[10px] text-muted tracking-[0.1em] uppercase">
                    Replace src: {item.src}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}