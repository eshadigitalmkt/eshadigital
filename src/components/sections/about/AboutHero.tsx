"use client";

import { useRef } from "react";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { gsap, useGSAP } from "@/lib/gsap";

export function AboutHero() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from("[data-reveal]", {
        y: 14,
        opacity: 0,
        filter: "blur(6px)",
        duration: 0.55,
        stagger: 0.1,
        ease: "power3.out",
      });
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <section ref={sectionRef} className="bg-background">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 pt-16 pb-10 text-center sm:pt-24 sm:pb-16">

        <h1
          data-reveal
          className="font-display text-4xl leading-[1.06] tracking-[-0.025em] text-balance text-[#141414] sm:text-5xl md:text-6xl lg:text-[64px]"
        >
          We help businesses grow in the{" "}
          <span className="text-[#0F4C3A]">digital world.</span>
        </h1>

        <p
          data-reveal
          className="max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base"
        >
          We help businesses build their digital presence through smart
          marketing strategies, creative design, and technology. From getting
          your brand online to reaching the right audience, we make the digital
          journey simple.
        </p>

        <div data-reveal className="mt-2">
          <ArrowButton href="/contact" data-lead>Let’s talk about your business</ArrowButton>
        </div>
      </div>
    </section>
  );
}
