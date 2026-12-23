"use client";

import { useRef } from "react";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { SERVICES } from "@/data/services";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const HEADLINE = ["Services", "that", "grow", "your"];

export function ServicesHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-word]", { yPercent: 110, duration: 0.8, stagger: 0.07 })
        .from("[data-reveal]", { y: 16, opacity: 0, filter: "blur(6px)", duration: 0.6, stagger: 0.1 }, "-=0.4");

      // Endless marquee; scrolling speeds it up and flips direction.
      const loop = gsap.to(trackRef.current, { xPercent: -50, duration: 40, ease: "none", repeat: -1 });
      const st = ScrollTrigger.create({
        onUpdate: (self) => {
          const v = gsap.utils.clamp(-6, 6, self.getVelocity() / 300);
          gsap.to(loop, { timeScale: (self.direction || 1) * Math.max(1, Math.abs(v)), duration: 0.3, overwrite: true });
          gsap.to(loop, { timeScale: self.direction || 1, duration: 1.2, delay: 0.3 });
        },
      });
      return () => st.kill();
    },
    { scope: sectionRef, dependencies: [] }
  );

  const names = [...SERVICES, ...SERVICES];

  return (
    <section ref={sectionRef} className="overflow-hidden bg-background pt-16 pb-12 sm:pt-24 sm:pb-16">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center">
        <h1 className="font-display text-4xl leading-[1.06] tracking-[-0.025em] text-[#141414] sm:text-5xl md:text-6xl lg:text-[68px]">
          {HEADLINE.map((w) => (
            <span key={w} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
              <span data-word className="inline-block pb-[0.08em]">{w}</span>
            </span>
          ))}
          <span className="inline-block overflow-hidden align-bottom">
            <span data-word className="inline-block pb-[0.08em] text-[#0F4C3A]">
              business online.
            </span>
          </span>
        </h1>

        <p data-reveal className="max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base">
          Branding, social media, websites, apps, SEO and ads — everything your
          business needs to get noticed, connect with customers and generate
          enquiries. Pick a service below and book a free call right from its card.
        </p>

        <div data-reveal className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
          <ArrowButton href="#services">Explore services</ArrowButton>
          <ArrowButton href="/contact" variant="secondary" data-lead>
            Book a free call
          </ArrowButton>
        </div>
      </div>

      {/* Flowing service names */}
      <div data-reveal className="relative mt-14 sm:mt-20" aria-hidden="true">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent sm:w-32" />
        <div ref={trackRef} className="flex w-max items-center">
          {names.map((s, i) => (
            <span key={i} className="flex items-center font-display text-3xl tracking-[-0.02em] text-[#141414] sm:text-5xl">
              <span className="px-6 sm:px-10">{s.title}</span>
              <span className="text-xl text-[#F5CE0A] sm:text-2xl">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
