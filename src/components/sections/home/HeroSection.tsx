"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { gsap, useGSAP } from "@/lib/gsap";

const FAN = [
  {
    src: "/images/hero/hero-social.jpg",
    alt: "Social media campaign and reels analytics showcase",
    width: "w-[38%]",
    layout: "-mr-8 z-10",
    rotate: -6,
    x: 48,
    ty: 24,
  },
  {
    src: "/images/hero/hero-websites.jpg",
    alt: "Custom high-converting agency website showcase",
    width: "w-[42%]",
    layout: "z-20",
    rotate: 0,
    x: 0,
    ty: -8,
  },
  {
    src: "/images/hero/hero-ecomm.jpg",
    alt: "Luxury e-commerce web application showcase",
    width: "w-[38%]",
    layout: "-ml-8 z-10",
    rotate: 6,
    x: -48,
    ty: 24,
  },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-fan-card]");
      cards.forEach((el, i) => gsap.set(el, { y: FAN[i].ty }));

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from("[data-hero-reveal]", {
        y: 14,
        opacity: 0,
        filter: "blur(6px)",
        duration: 0.55,
        stagger: 0.1,
      }).fromTo(
        cards,
        {
          x: (i) => FAN[i].x,
          y: (i) => FAN[i].ty + 20,
          opacity: 0,
          filter: "blur(6px)",
        },
        {
          x: 0,
          y: (i) => FAN[i].ty,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.6,
          stagger: 0.1,
        },
        "-=0.2"
      );
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-background"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-9 px-6 py-16 text-center sm:gap-10 sm:py-20">
        {/* Header */}
        <div className="flex w-full max-w-2xl flex-col items-center gap-5">
          <h1
            data-hero-reveal
            className="font-display text-4xl leading-[1.06] tracking-[-0.025em] text-balance text-[#141414] sm:text-5xl md:text-6xl lg:text-[64px]"
          >
            Marketing that grows
            <br />
            your <span className="text-[#0F4C3A]">brand online.</span>
          </h1>
          <p
            data-hero-reveal
            className="max-w-lg text-sm leading-relaxed text-zinc-600 sm:text-base"
          >
            We craft campaigns, social media, logos, websites and e-commerce
            applications — built to rank on Google and bring you customers.
          </p>
        </div>

        {/* CTAs + social proof */}
        <div data-hero-reveal className="flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
            <ArrowButton href="/contact" data-lead>Book a free call</ArrowButton>
            <ArrowButton href="/work" variant="secondary">
              View our work
            </ArrowButton>
          </div>

        </div>

        {/* Image fan */}
        <div className="mx-auto w-full max-w-3xl">
          <div className="relative flex w-full items-center justify-center">
            {FAN.map((card) => (
              <div
                key={card.src}
                data-fan-card
                className={`relative aspect-[4/5] shrink-0 overflow-hidden rounded-xl shadow-xl outline outline-black/10 ${card.width} ${card.layout}`}
                style={{ rotate: `${card.rotate}deg` }}
              >
                <Image
                  src={card.src}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 42vw, 320px"
                  priority
                  className="object-cover"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
