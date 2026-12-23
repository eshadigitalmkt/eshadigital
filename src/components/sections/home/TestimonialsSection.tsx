"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";

interface Testimonial {
  name: string;
  company: string;
  quote: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Aria Mensah",
    company: "Aurelia",
    quote:
      "Esha rebuilt our brand from scratch — online sales doubled in just three months.",
  },
  {
    name: "Marco De Luca",
    company: "Veloce",
    quote:
      "Our paid campaigns finally turn a profit. This team simply understands growth.",
  },
  {
    name: "Priya Nair",
    company: "Solara",
    quote:
      "The new website ranks on page one and converts visitors like nothing before it.",
  },
  {
    name: "Noah Kim",
    company: "Nori Studio",
    quote:
      "Content that actually sounds like us. Our engagement is up more than four times.",
  },
  {
    name: "Lena Fischer",
    company: "Atelier Co.",
    quote:
      "From the logo to launch day, every single detail was handled with real care.",
  },
  {
    name: "Sam Okafor",
    company: "Kinetix",
    quote:
      "They treat our budget like their own. The return on investment speaks for itself.",
  },
];

const GRADIENTS = [
  "from-[#0F4C3A] to-[#1b6b53]",
  "from-[#141414] to-[#444]",
  "from-[#7a5c00] to-[#F5CE0A]",
  "from-[#1f3a5a] to-[#4a7a9c]",
  "from-[#5a1f1f] to-[#9c4a4a]",
  "from-[#2a2a52] to-[#4b4b8f]",
];

// Scatter slots around the centre: {left%, top%, size px, rotate, testimonial}
const SCATTER = [
  { l: 3, t: 20, s: 92, r: -8, i: 0 },
  { l: 15, t: 52, s: 72, r: 6, i: 1 },
  { l: 8, t: 78, s: 80, r: -5, i: 2 },
  { l: 24, t: 8, s: 64, r: 8, i: 3 },
  { l: 30, t: 80, s: 70, r: -6, i: 4 },
  { l: 38, t: 4, s: 56, r: 7, i: 5 },
  { l: 62, t: 6, s: 60, r: -5, i: 1 },
  { l: 72, t: 14, s: 76, r: 6, i: 2 },
  { l: 86, t: 36, s: 90, r: -7, i: 3 },
  { l: 78, t: 66, s: 72, r: 8, i: 4 },
  { l: 90, t: 76, s: 62, r: -8, i: 5 },
  { l: 64, t: 82, s: 68, r: 5, i: 0 },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
}

function Avatar({ i, className = "" }: { i: number; className?: string }) {
  const t = TESTIMONIALS[i];
  return (
    <div
      className={`flex items-center justify-center bg-gradient-to-br font-semibold text-white ${GRADIENTS[i % GRADIENTS.length]} ${className}`}
    >
      {initials(t.name)}
    </div>
  );
}

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useGSAP(
    () => {
      const avatars = gsap.utils.toArray<HTMLElement>("[data-avatar]");
      gsap.set(avatars, { xPercent: -50, yPercent: -50 });

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      gsap.from(avatars, {
        scale: 0.5,
        opacity: 0,
        duration: 0.7,
        ease: "back.out(1.4)",
        stagger: { amount: 0.6, from: "random" },
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      });

      // Gentle continuous drift so the collage stays lively.
      avatars.forEach((el) => {
        gsap.to(el, {
          x: () => gsap.utils.random(-16, 16),
          y: () => gsap.utils.random(-16, 16),
          duration: () => gsap.utils.random(2.6, 3.6),
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: gsap.utils.random(0, 1.5),
        });
      });
    },
    { scope: sectionRef, dependencies: [] }
  );

  const current = active !== null ? TESTIMONIALS[active] : null;

  return (
    <section ref={sectionRef} className="relative w-full overflow-hidden py-20 sm:py-28">
      {/* Desktop collage */}
      <div className="relative mx-auto hidden h-[600px] w-full max-w-6xl px-8 md:block">
        {SCATTER.map((a, idx) => (
          <button
            key={idx}
            data-avatar
            type="button"
            onMouseEnter={() => setActive(a.i)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(a.i)}
            onBlur={() => setActive(null)}
            aria-label={`Testimonial from ${TESTIMONIALS[a.i].name}`}
            className={`absolute z-10 overflow-hidden rounded-2xl text-lg shadow-[0_14px_36px_rgba(0,0,0,0.14)] transition-[box-shadow] duration-300 hover:z-30 ${
              active === a.i ? "z-20 ring-2 ring-[#F5CE0A]" : "ring-1 ring-black/5"
            }`}
            style={{
              left: `${a.l}%`,
              top: `${a.t}%`,
              width: a.s,
              height: a.s,
              rotate: `${a.r}deg`,
            }}
          >
            <Avatar i={a.i} className="h-full w-full rounded-2xl" />
          </button>
        ))}

        {/* Centre text */}
        <div
          className={`pointer-events-none absolute left-1/2 top-1/2 z-20 w-full max-w-md -translate-x-1/2 -translate-y-1/2 text-center transition-opacity duration-300 ${
            current ? "opacity-0" : "opacity-100"
          }`}
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase">
            Testimonials
          </p>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight text-[#141414] lg:text-5xl">
            Trusted by leaders
            <br />
            <span className="text-zinc-400">from various industries</span>
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-sm text-zinc-500">
            Learn why professionals trust our solutions to complete their
            customer journeys.
          </p>
          <Link
            href="/work"
            className="pointer-events-auto mt-6 inline-flex items-center gap-2 rounded-full bg-[#141414] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0F4C3A]"
          >
            Read Success Stories
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>

        {/* Hover modal */}
        <div
          className={`pointer-events-none absolute left-1/2 top-1/2 z-40 w-[min(90%,420px)] -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
            current ? "scale-100 opacity-100" : "scale-95 opacity-0"
          }`}
        >
          {current && (
            <div className="rounded-3xl bg-white p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.22)] ring-1 ring-black/5">
              <Avatar i={active!} className="mx-auto mb-4 h-16 w-16 rounded-full text-lg" />

              <svg viewBox="0 0 24 24" className="mx-auto h-6 w-6 fill-[#0F4C3A]" aria-hidden="true">
                <path d="M10 7H6a3 3 0 0 0-3 3v7h7v-7H6c0-1.1.9-2 2-2h2V7Zm11 0h-4a3 3 0 0 0-3 3v7h7v-7h-4c0-1.1.9-2 2-2h2V7Z" />
              </svg>
              <p className="mt-3 text-lg italic leading-relaxed text-zinc-600">
                {current.quote}
              </p>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#141414]">
                {current.name}
              </h3>
              <p className="text-sm text-zinc-500">{current.company}</p>
            </div>
          )}
        </div>
      </div>

      {/* Mobile fallback: simple stacked cards */}
      <div className="mx-auto w-full max-w-md px-4 md:hidden">
        <p className="text-center text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase">
          Testimonials
        </p>
        <h2 className="mt-3 text-center font-display text-3xl tracking-tight text-[#141414]">
          Trusted by leaders from various industries
        </h2>
        <div className="mt-8 space-y-4">
          {TESTIMONIALS.slice(0, 3).map((t, i) => (
            <div
              key={t.name}
              className="rounded-2xl bg-white p-6 text-center shadow-[0_14px_36px_rgba(0,0,0,0.1)] ring-1 ring-black/5"
            >
              <div className="mx-auto mb-3 h-14 w-14">
                <Avatar i={i} className="h-14 w-14 rounded-full text-base" />
              </div>
              <p className="text-sm italic leading-relaxed text-zinc-500">
                {t.quote}
              </p>
              <h3 className="mt-3 font-semibold text-[#141414]">{t.name}</h3>
              <p className="text-sm text-zinc-500">{t.company}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
