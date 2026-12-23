"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { SERVICES } from "@/data/services";
import { gsap, useGSAP } from "@/lib/gsap";

const STACK_TOP = 96; // px below the sticky navbar
const STACK_STEP = 14; // each card peeks this much below the previous

function Check() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 fill-none stroke-[#F5CE0A]" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function ServicesCards() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const wraps = gsap.utils.toArray<HTMLElement>("[data-card-wrap]");
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-intro]", {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        });

        wraps.forEach((wrap) => {
          // Content rises in as each card arrives.
          gsap.from(wrap.querySelectorAll("[data-card-reveal]"), {
            y: 28,
            opacity: 0,
            duration: 0.7,
            stagger: 0.07,
            ease: "power3.out",
            scrollTrigger: { trigger: wrap, start: "top 75%" },
          });
          // Image drifts inside its frame.
          gsap.fromTo(
            wrap.querySelector("[data-card-img]"),
            { yPercent: -8 },
            { yPercent: 8, ease: "none", scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom top", scrub: true } }
          );
        });
      });

      // Desktop stack: the card underneath shrinks and dims as the next one slides over it.
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        wraps.forEach((wrap, i) => {
          const next = wraps[i + 1];
          if (!next) return;
          const card = wrap.querySelector("[data-card]");
          const shade = wrap.querySelector("[data-card-shade]");
          const st = {
            trigger: next,
            start: "top bottom",
            end: `top ${STACK_TOP + (i + 1) * STACK_STEP}px`,
            scrub: true,
          };
          gsap.to(card, { scale: 0.94, ease: "none", scrollTrigger: st });
          gsap.to(shade, { opacity: 0.55, ease: "none", scrollTrigger: st });
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <section ref={sectionRef} id="services" className="scroll-mt-24 py-14 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-3 sm:px-6 lg:px-8">
        {/* Intro */}
        <div className="flex flex-col gap-4 px-1 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <h2
            data-intro
            className="max-w-2xl font-display text-3xl leading-[1.08] tracking-[-0.025em] text-balance text-[#141414] sm:text-4xl lg:text-5xl"
          >
            Everything you need.{" "}
            <span className="text-[#0F4C3A]">All in one place.</span>
          </h2>
          <p data-intro className="max-w-sm text-base leading-relaxed text-zinc-600">
            Each card covers what’s included and what you get. Found the right
            fit? Book a free call straight from the card.
          </p>
        </div>

        {/* Stack */}
        <div className="mt-10 flex flex-col gap-6 sm:mt-14 lg:gap-10">
          {SERVICES.map((s, i) => (
            <div
              key={s.id}
              data-card-wrap
              className="lg:sticky"
              style={{ top: STACK_TOP + i * STACK_STEP }}
            >
              <article
                data-card
                aria-labelledby={`${s.id}-title`}
                className="relative origin-top overflow-hidden rounded-[28px] bg-[#141414] text-white shadow-[0_-10px_40px_rgba(0,0,0,0.12)] sm:rounded-[36px] lg:h-[calc(100svh-8.5rem)] lg:max-h-[760px] lg:min-h-[600px]"
              >
                <div className="grid h-full grid-cols-1 lg:grid-cols-12">
                  {/* Copy */}
                  <div className="flex flex-col gap-5 p-6 sm:p-10 lg:col-span-7 lg:justify-between lg:gap-4 lg:p-12">
                    <div>
                      <div data-card-reveal className="flex items-center gap-3 text-xs font-medium tracking-wide text-white/45">
                        <span className="font-display text-sm text-[#F5CE0A]">{String(i + 1).padStart(2, "0")}</span>
                        <span className="h-px w-8 bg-white/20" />
                        <span className="uppercase">{s.summary}</span>
                      </div>
                      <h3
                        id={`${s.id}-title`}
                        data-card-reveal
                        className="mt-4 font-display text-4xl leading-[1.02] tracking-[-0.03em] sm:text-5xl lg:text-6xl"
                      >
                        {s.title}
                      </h3>
                      <p data-card-reveal className="mt-4 max-w-lg text-sm leading-relaxed text-white/65 sm:text-base">
                        {s.description}
                      </p>
                    </div>

                    <div data-card-reveal className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-white/40">What’s included</p>
                        <ul className="mt-3 flex flex-col gap-2">
                          {s.deliverables.map((d) => (
                            <li key={d} className="flex gap-2.5 text-sm text-white/85">
                              <Check />
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-white/40">What you get</p>
                        <ul className="mt-3 flex flex-col gap-2">
                          {s.outcomes.map((o) => (
                            <li key={o} className="flex gap-2.5 text-sm text-white/85">
                              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F4C3A] ring-2 ring-[#3aa57f]/40" />
                              {o}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div data-card-reveal>
                      <ArrowButton href="/contact" data-lead={s.title}>Book a free call</ArrowButton>
                    </div>
                  </div>

                  {/* Image */}
                  <div className="relative order-first h-56 overflow-hidden sm:h-72 lg:order-none lg:col-span-5 lg:h-auto lg:p-4 lg:pl-0">
                    <div className="relative h-full w-full overflow-hidden lg:rounded-[24px]">
                      <div data-card-img className="absolute -inset-y-[10%] inset-x-0">
                        <Image
                          src={s.image}
                          alt={`${s.title} work by Esha`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          className="object-cover"
                        />
                      </div>
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414]/40 to-transparent" />
                    </div>
                  </div>
                </div>

                {/* Dims the card as the next one covers it */}
                <div data-card-shade aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black opacity-0" />
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
