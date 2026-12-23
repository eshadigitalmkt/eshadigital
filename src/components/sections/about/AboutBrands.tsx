"use client";

import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { ClientsGrid } from "@/components/sections/home/ClientsSection";
import { gsap, useGSAP } from "@/lib/gsap";

export function AboutBrands() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from("[data-reveal]", {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
      });
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <section ref={sectionRef} className="py-14 sm:py-20">
      <Container>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <h2
            data-reveal
            className="max-w-2xl font-display text-3xl leading-[1.08] tracking-[-0.025em] text-balance text-[#141414] sm:text-4xl lg:text-5xl"
          >
            20+ brands. Different industries.{" "}
            <span className="text-[#0F4C3A]">One digital approach.</span>
          </h2>
          <p
            data-reveal
            className="max-w-sm text-base leading-relaxed text-zinc-600 lg:pb-1"
          >
            We’ve worked with businesses across different industries, helping
            them establish and improve their digital presence.
          </p>
        </div>

        <div data-reveal>
          <ClientsGrid className="mt-8 sm:mt-10" />
        </div>
      </Container>
    </section>
  );
}
