"use client";

import { useForm, ValidationError } from "@formspree/react";

export default function ContactForm({ topic }: { topic?: string }) {
  const [state, handleSubmit] = useForm("mzdyqwrz");

  if (state.succeeded) {
    return (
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
    );
  }

  return (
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

      {topic && <input type="hidden" name="topic" value={topic} />}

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
  );
}
