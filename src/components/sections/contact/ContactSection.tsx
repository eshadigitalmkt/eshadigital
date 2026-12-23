"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { Container } from "@/components/ui/Container";
import { Select } from "@/components/ui/Select";
import { gsap, useGSAP } from "@/lib/gsap";
import { SITE_CONFIG } from "@/lib/seo";

const CONTACT_EMAIL = SITE_CONFIG.email;
const HEADLINE = ["Let’s", "talk."];

const BUDGETS = [
  "Under ₹50k / month",
  "₹50k – ₹1L / month",
  "₹1L – ₹2.5L / month",
  "₹2.5L+ / month",
  "Not sure yet",
];

// Compose a prefilled mailto so the form works with no backend.
function buildMailto(f: {
  name: string;
  email: string;
  company: string;
  budget: string;
  message: string;
}): string {
  const subject = `New enquiry from ${f.name || "website"}`;
  const body = [
    `Name: ${f.name}`,
    `Email: ${f.email}`,
    f.company && `Company: ${f.company}`,
    f.budget && `Budget: ${f.budget}`,
    "",
    f.message,
  ]
    .filter(Boolean)
    .join("\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

const inputClass =
  "w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[15px] text-white placeholder:text-white/35 outline-none transition-colors focus:border-[#F5CE0A]/70 focus:bg-white/[0.06]";
const labelClass = "mb-2 block text-xs font-medium uppercase tracking-wide text-white/50";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [sent, setSent] = useState(false);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const tl = gsap.timeline({
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        defaults: { ease: "power3.out" },
      });

      tl.from("[data-word]", { yPercent: 110, duration: 0.7, stagger: 0.09 })
        .from("[data-reveal]", { y: 18, opacity: 0, duration: 0.6, stagger: 0.1 }, "-=0.35");
    },
    { scope: sectionRef, dependencies: [] }
  );

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    window.location.href = buildMailto({
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      company: String(data.get("company") ?? ""),
      budget: String(data.get("budget") ?? ""),
      message: String(data.get("message") ?? ""),
    });
    setSent(true);
  }

  return (
    <section ref={sectionRef} className="pt-16 pb-24 sm:pt-24 sm:pb-32">
      <Container>
        {/* Eyebrow */}
        <div
          data-reveal
          className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-1.5 text-sm font-medium text-zinc-600"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#F5CE0A]" />
          Get in touch
        </div>

        {/* Headline */}
        <h1 className="mt-6 font-display font-medium leading-[0.9] tracking-[-0.04em] text-foreground">
          {HEADLINE.map((word, i) => (
            <span key={i} className="mr-[0.14em] inline-block overflow-hidden align-bottom">
              <span
                data-word
                className="inline-block pb-[0.12em] text-[16vw] sm:text-[13vw] lg:text-[8.5vw]"
              >
                {word}
                {i === HEADLINE.length - 1 && (
                  <span className="align-top text-[0.3em] text-[#F5CE0A]">✦</span>
                )}
              </span>
            </span>
          ))}
        </h1>

        <p data-reveal className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
          Tell us what you’re working on and where you want to grow. We’ll get
          back to you within one business day with a plan to move the needle.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: direct contact */}
          <div data-reveal className="flex flex-col gap-4 lg:col-span-5">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="group flex items-center justify-between rounded-[28px] border border-zinc-200 bg-white p-6 transition-colors hover:border-[#F5CE0A]"
            >
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                  Email us
                </p>
                <p className="mt-1 text-lg font-medium text-foreground">{CONTACT_EMAIL}</p>
              </div>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#141414] transition-transform duration-200 group-hover:scale-110">
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-none stroke-[#f9f9f9]"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>

            <div className="rounded-[28px] border border-zinc-200 bg-white p-6">
              <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                Response time
              </p>
              <p className="mt-1 text-lg font-medium text-foreground">
                Within one business day
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-500">
                Prefer a call? Drop your details in the form and we’ll send a
                booking link with your reply.
              </p>
            </div>
          </div>

          {/* Right: form card */}
          <div data-reveal className="lg:col-span-7">
            {sent ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center rounded-[32px] bg-[#141414] p-10 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F5CE0A]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6 fill-none stroke-[#141414]"
                    strokeWidth={2.4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <h2 className="mt-5 font-display text-2xl font-medium text-[#f9f9f9]">
                  Your email’s on its way
                </h2>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/60">
                  We’ve opened your email app with the details filled in. Hit
                  send and we’ll be in touch within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 text-sm font-medium text-[#F5CE0A] underline-offset-4 hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-[32px] bg-[#141414] p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelClass}>
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@company.com"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className={labelClass}>
                      Company <span className="text-white/30">(optional)</span>
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Company name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="budget" className={labelClass}>
                      Budget <span className="text-white/30">(optional)</span>
                    </label>
                    <Select
                      id="budget"
                      name="budget"
                      theme="dark"
                      placeholder="Select a range"
                      options={BUDGETS}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="message" className={labelClass}>
                    What can we help with?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell us about your goals, timeline, and what success looks like."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <ArrowButton type="submit" className="mt-6 self-start">
                  Send message
                </ArrowButton>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
