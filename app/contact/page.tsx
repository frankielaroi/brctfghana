"use client";

import { useForm, ValidationError } from "@formspree/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Pic from "@/public/JCE_9025.jpg"

export default function Contact() {
  const [state, handleSubmit] = useForm("mzdyqwrz");

  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-[140px] pb-[80px]">
        <section className="px-8 lg:px-[60px] max-w-[1200px] mx-auto mb-16 flex flex-col justify-center min-h-[50vh] relative overflow-hidden">
          <div className="hero-glow"></div>

          <div className="font-mono text-[11px] font-semibold text-brand-red-light tracking-[0.2em] uppercase mb-7">
            Get in touch
          </div>

          <h1 className="font-display text-[clamp(44px,8vw,80px)] lg:text-[clamp(56px,6vw,80px)] font-extrabold leading-[0.95] tracking-[-.04em] mb-6">
            Let&apos;s <span className="text-brand-red">Talk</span>.
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start mt-6">
            <div>
              <p className="text-[18px] font-light text-muted2 max-w-[640px] leading-[1.6] mb-12">
                Reach out to our team regarding sponsorships, participating, or media inquiries. 
                We&apos;re here to help forge the defenders of tomorrow.
              </p>

              {state.succeeded ? (
                <div className="max-w-[640px] rounded-2xl border border-brand-red/40 bg-surface px-6 py-8">
                  <p className="font-mono text-[11px] text-brand-red-light tracking-[0.14em] uppercase mb-3">
                    Message Received
                  </p>
                  <h3 className="font-display text-[28px] font-bold tracking-[-0.02em] mb-3">
                    Thank you for reaching out.
                  </h3>
                  <p className="text-[15px] text-muted2 leading-[1.7]">
                    We have received your message and our team will get back to
                    you soon.
                  </p>
                </div>
              ) : (
              <form className="max-w-[640px] flex flex-col gap-6 relative z-10 w-full" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-mono text-[11px] text-muted tracking-[0.1em] uppercase">Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name"
                      placeholder="John Doe" 
                      required
                      className="w-full bg-surface border border-border rounded-xl px-5 py-4 text-white font-body text-[15px] focus:outline-none focus:border-brand-red/50 transition-colors duration-300"
                    />
                    <ValidationError
                      prefix="Name"
                      field="name"
                      errors={state.errors}
                      className="text-[12px] text-brand-red-light"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="font-mono text-[11px] text-muted tracking-[0.1em] uppercase">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email"
                      placeholder="john@example.com" 
                      required
                      className="w-full bg-surface border border-border rounded-xl px-5 py-4 text-white font-body text-[15px] focus:outline-none focus:border-brand-red/50 transition-colors duration-300"
                    />
                    <ValidationError
                      prefix="Email"
                      field="email"
                      errors={state.errors}
                      className="text-[12px] text-brand-red-light"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2 w-full">
                  <label htmlFor="message" className="font-mono text-[11px] text-muted tracking-[0.1em] uppercase">Message</label>
                  <textarea 
                    id="message" 
                    name="message"
                    placeholder="How can we help?" 
                    rows={5}
                    required
                    className="w-full bg-surface border border-border rounded-xl px-5 py-4 text-white font-body text-[15px] focus:outline-none focus:border-brand-red/50 transition-colors duration-300 resize-none"
                  ></textarea>
                  <ValidationError
                    prefix="Message"
                    field="message"
                    errors={state.errors}
                    className="text-[12px] text-brand-red-light"
                  />
                </div>

                <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

                <ValidationError
                  errors={state.errors}
                  className="text-[13px] text-brand-red-light"
                />

                <button 
                  type="submit" 
                  disabled={state.submitting}
                  className="mt-2 w-fit font-mono text-[12px] font-semibold text-white bg-brand-red px-8 py-4 rounded-md tracking-[0.05em] transition-all duration-200 hover:bg-[#a50d25]"
                >
                  {state.submitting ? "Sending..." : "Send Message →"}
                </button>
              </form>
              )}
            </div>

            <div className="w-full aspect-[4/3] lg:aspect-auto lg:h-full bg-surface border border-border rounded-2xl relative overflow-hidden group">
              <Image
                src={Pic}
                alt="Friendly behind-the-scenes photo of organizers assisting attendees at a help desk while others network nearby."
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                <p className="font-mono text-[10px] text-muted tracking-[0.1em] uppercase">
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-8 lg:px-[60px] py-16 bg-black">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-surface border border-border rounded-xl flex flex-col gap-4">
              <h3 className="font-display text-[22px] font-bold tracking-[-.02em]">General</h3>
              <p className="text-[14px] text-muted2 leading-[1.6]">
                Questions about the CTF timeline, rules, or platforms.
              </p>
              <a href="mailto:hello@brCTFghana.com" className="font-mono text-[12px] text-brand-red hover:text-white transition-colors duration-200 mt-2">hello@brCTFghana.com</a>
            </div>

            <div className="p-8 bg-surface border border-border rounded-xl flex flex-col gap-4">
              <h3 className="font-display text-[22px] font-bold tracking-[-.02em]">Sponsorships</h3>
              <p className="text-[14px] text-muted2 leading-[1.6]">
                Partner with us to support the ecosystem and hire top talent.
              </p>
              <a href="mailto:sponsor@brCTFghana.com" className="font-mono text-[12px] text-brand-red hover:text-white transition-colors duration-200 mt-2">sponsor@brCTFghana.com</a>
            </div>

            <div className="p-8 bg-surface border border-border rounded-xl flex flex-col gap-4">
              <h3 className="font-display text-[22px] font-bold tracking-[-.02em]">Call for Papers</h3>
              <p className="text-[14px] text-muted2 leading-[1.6]">
                Submit your research and run technical workshops at the event.
              </p>
              <a href="mailto:papers@brCTFghana.com" className="font-mono text-[12px] text-brand-red hover:text-white transition-colors duration-200 mt-2">papers@brCTFghana.com</a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}