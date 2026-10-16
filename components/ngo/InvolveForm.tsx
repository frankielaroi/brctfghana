"use client";

import { useState } from "react";
import ContactForm from "@/components/ContactForm";
import { EMAIL, WAYS_IN } from "@/lib/content";

// The "choose how to help" list beside the contact form, shared by the
// homepage and the Get Involved page.
export default function InvolveForm({ initial = 0 }: { initial?: number }) {
  const [activeWay, setActiveWay] = useState(initial);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
      <div className="reveal flex flex-col gap-3">
        {WAYS_IN.map(({ icon: Icon, name, text }, i) => (
          <button
            key={name}
            type="button"
            onClick={() => setActiveWay(i)}
            aria-pressed={activeWay === i}
            className={`flex items-center gap-5 text-left p-5 rounded-xl border-l-[3px] cursor-none transition-all duration-200 ${
              activeWay === i
                ? "bg-paper border-brand-red shadow-[0_18px_50px_-28px_rgba(23,19,15,0.45)]"
                : "border-transparent hover:bg-paper/70"
            }`}
          >
            <span className={`w-[46px] h-[46px] shrink-0 rounded-full flex items-center justify-center transition-colors duration-200 ${
              activeWay === i ? "bg-brand-red text-white" : "bg-brand-red-dim text-brand-red"
            }`}>
              <Icon className="w-5 h-5" />
            </span>
            <span>
              <span className="block font-display text-[18px] font-bold tracking-[-.01em] mb-1">{name}</span>
              <span className="block text-[14px] text-ink2 leading-[1.55]">{text}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="reveal reveal-delay-1 bg-forest text-white rounded-2xl p-7 sm:p-10 shadow-[0_30px_80px_-30px_rgba(12,43,30,0.7)]">
        <h3 className="font-display text-[30px] font-extrabold tracking-[-.02em] mb-2">
          Let&apos;s build it <em className="accent !text-gold">together</em>
        </h3>
        <p className="text-[14px] text-white/70 mb-7">
          Fill the form below for: <span className="text-white font-semibold">{WAYS_IN[activeWay].name}</span>
        </p>
        <ContactForm topic={WAYS_IN[activeWay].name} />
        <p className="text-[13px] text-white/50 mt-6">
          Prefer email?{" "}
          <a href={`mailto:${EMAIL}`} className="text-gold cursor-none transition-colors duration-200 hover:text-white">{EMAIL}</a>
        </p>
      </div>
    </div>
  );
}
