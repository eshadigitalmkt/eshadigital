"use client";

import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { gsap, useGSAP } from "@/lib/gsap";

export function AboutWho() {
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
        <div className="grid grid-cols-1 gap-10 border-t border-zinc-200 pt-10 lg:grid-cols-12 lg:gap-16 lg:pt-12">
          {/* Left: headline + stat */}
          <div className="lg:col-span-6">
            <h2
              data-reveal
              className="font-display text-3xl leading-[1.08] tracking-[-0.025em] text-balance text-[#141414] sm:text-4xl lg:text-5xl"
            >
              We turn business ideas into{" "}
              <span className="text-[#0F4C3A]">digital experiences.</span>
            </h2>

            <div data-reveal className="mt-8 flex items-end gap-4">
              <span className="font-display text-7xl leading-none tracking-[-0.04em] text-[#141414] sm:text-8xl">
                20<span className="text-[#F5CE0A]">+</span>
              </span>
              <span className="pb-2 text-sm leading-snug text-zinc-500">
                brands across
                <br />
                different industries
              </span>
            </div>
          </div>

          {/* Right: story */}
          <div className="flex flex-col gap-5 text-base leading-relaxed text-zinc-600 sm:text-lg lg:col-span-6 lg:pt-2">
            <p data-reveal>
              At Esha Digital Marketing, we work with businesses to build their
              online presence and create opportunities for growth.
            </p>
            <p data-reveal>
              Every business has different goals and challenges. Our approach is
              simple:{" "}
              <span className="font-medium text-[#141414]">
                understand your business, create the right strategy, and bring it
                to life
              </span>{" "}
              through design, development, and digital marketing.
            </p>
            <p data-reveal>
              We focus on work that helps businesses get noticed, connect with
              customers, and generate enquiries.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
