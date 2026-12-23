"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { gsap, useGSAP } from "@/lib/gsap";

interface CTASectionProps {
  headline?: string[];
  eyebrow?: string;
  description?: string;
  ctaHref?: string;
  ctaLabel?: string;
  onCtaClick?: () => void;
}

const HEADLINE = ["Let’s", "grow."];

export function CTASection({
  headline = HEADLINE,
  description = "Marketing that actually moves the needle — campaigns, social, websites and SEO, built to rank on Google and bring you customers.",
  ctaHref = "/contact",
  ctaLabel = "Book a free call",
  onCtaClick,
}: CTASectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReduced) return;

      const tl = gsap.timeline({
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        defaults: { ease: "power3.out" },
      });

      tl.from("[data-word]", {
        yPercent: 110,
        duration: 0.7,
        stagger: 0.09,
      })
        .from("[data-cta-reveal]", {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.12,
        }, "-=0.3");
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <section ref={sectionRef} className="w-full px-3 sm:px-6 lg:px-8">
      <div className="relative flex min-h-[600px] w-full flex-col overflow-hidden rounded-[32px] bg-[#141414] sm:min-h-[640px] sm:rounded-[40px]">
        {/* Background image */}
        <Image
          src="/images/cta-bg.png"
          alt=""
          fill
          sizes="100vw"
          preload
          className="object-cover"
        />

        {/* Noise overlay */}
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05]">
          <filter id="cta-noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#cta-noise)" />
        </svg>

        {/* Gradient overlay for depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50"
        />




        {/* Bottom content */}
        <div className="relative z-10 mt-auto px-6 pb-8 sm:px-10 sm:pb-10">
          <div className="grid grid-cols-12 items-end gap-6">
            {/* Huge headline */}
            <h2 className="col-span-12 font-display font-medium leading-[0.9] tracking-[-0.05em] text-[#f9f9f9] lg:col-span-8">
              {headline.map((word, i) => (
                <span key={i} className="mr-[0.12em] inline-block overflow-hidden align-bottom">
                  <span
                    data-word
                    className="inline-block pb-[0.14em] text-[15vw] sm:text-[12vw] lg:text-[8.5vw]"
                  >
                    {word}
                    {i === headline.length - 1 && (
                      <span className="align-top text-[0.3em] text-[#F5CE0A]">✦</span>
                    )}
                  </span>
                </span>
              ))}
            </h2>

            {/* Description + CTA */}
            <div className="col-span-12 flex flex-col gap-5 pb-2 lg:col-span-4 lg:pb-6">
              <p data-cta-reveal className="text-sm leading-relaxed text-white/70 sm:text-base">
                {description}
              </p>
              <ArrowButton data-cta-reveal data-lead href={ctaHref} onClick={onCtaClick} className="self-start">
                {ctaLabel}
              </ArrowButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
