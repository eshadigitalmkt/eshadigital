"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import { SERVICES } from "@/data/services";

// Placeholder imagery (reusing hero shots) — swap per service later.
const SERVICE_IMAGES: Record<string, string> = {
  branding: "/images/hero/hero-branding.jpg",
  "social-media": "/images/hero/hero-social.jpg",
  marketing: "/images/hero/hero-marketing.jpg",
  "web-development": "/images/hero/hero-websites.jpg",
  "app-development": "/images/hero/hero-mobile-shop.jpg",
  seo: "/images/hero/hero-creative.jpg",
  ppc: "/images/hero/hero-ecomm.jpg",
};

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const xTo = useRef<((v: number) => void) | null>(null);
  const yTo = useRef<((v: number) => void) | null>(null);
  const [active, setActive] = useState<number | null>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      // Cursor-following floating image.
      const el = floatRef.current;
      if (el && !prefersReduced) {
        gsap.set(el, { xPercent: -50, yPercent: -50 });
        xTo.current = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
        yTo.current = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
      }

      if (prefersReduced) return;

      gsap.from("[data-reveal-line]", {
        yPercent: 110,
        duration: 0.9,
        ease: "power4.out",
        stagger: 0.12,
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });

      gsap.from("[data-reveal-fade]", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: "[data-reveal-fade]", start: "top 85%" },
      });

      gsap.from("[data-service-row]", {
        yPercent: 60,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: "[data-service-list]", start: "top 80%" },
      });
    },
    { scope: sectionRef, dependencies: [] }
  );

  const handleMove = (e: React.MouseEvent) => {
    xTo.current?.(e.clientX);
    yTo.current?.(e.clientY);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMove}
      className="relative mx-3 overflow-hidden rounded-[32px] bg-[#141414] py-24 text-white sm:mx-6 sm:rounded-[40px] sm:py-32 lg:mx-8"
    >
      {/* Cursor-following image reveal */}
      <div
        ref={floatRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-40 hidden h-[260px] w-[340px] overflow-hidden rounded-2xl shadow-[0_30px_80px_rgba(0,0,0,0.5)] transition-[opacity,transform] duration-300 ease-out lg:block ${active !== null ? "scale-100 rotate-0 opacity-100" : "scale-90 rotate-6 opacity-0"
          }`}
      >
        {SERVICES.map((service, index) => (
          <Image
            key={service.id}
            src={SERVICE_IMAGES[service.id]}
            alt=""
            fill
            sizes="340px"
            className={`object-cover transition-opacity duration-300 ${active === index ? "opacity-100" : "opacity-0"
              }`}
          />
        ))}
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Intro */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">

            <h2 className="mt-5 font-display text-5xl leading-[0.95] tracking-[-0.02em] sm:text-7xl lg:text-[82px]">
              <span className="block overflow-hidden pb-1">
                <span data-reveal-line className="block">
                  Esha&rsquo;s
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span data-reveal-line className="block text-[#F5CE0A]">
                  Expertise.
                </span>
              </span>
            </h2>
          </div>

          <div className="flex flex-col justify-end gap-6 lg:col-span-6">
            <p data-reveal-fade className="max-w-xl text-base text-white/70 sm:text-lg">
              At ESHA, creative elegance and knowledge sharing drive each of our
              projects. Specialists in marketing strategy, brand culture,
              branding, and web &amp; mobile development, we design tailor-made
              solutions to enhance your visual identity and optimize your
              communication strategy.
            </p>
            <p data-reveal-fade className="max-w-xl text-lg font-medium text-white sm:text-xl">
              Turn every idea into a unique experience with our expertise.
            </p>
          </div>
        </div>

        {/* Service list */}
        <ul data-service-list className="mt-16 sm:mt-24">
          {SERVICES.map((service, index) => (
            <li key={service.id} data-service-row className="overflow-hidden">
              <Link
                href="/services"
                onMouseEnter={() => setActive(index)}
                onMouseLeave={() => setActive(null)}
                className="group relative flex items-center justify-between border-t border-white/12 px-5 py-6 sm:px-9 sm:py-8"
              >
                {/* Yellow fill wipes up on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 inset-y-1.5 origin-bottom scale-y-0 rounded-full bg-[#F5CE0A] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-y-100"
                />

                <div className="relative z-10 flex items-baseline gap-4 sm:gap-7">
                  <span className="w-7 text-sm font-semibold text-white/35 transition-colors duration-300 group-hover:text-[#141414]/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-3xl tracking-tight text-white transition-[color,transform] duration-400 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-2 group-hover:text-[#141414] sm:text-5xl lg:text-6xl">
                    {service.title}
                  </span>
                </div>

                <div className="relative z-10 flex items-center gap-6">
                  <span className="hidden max-w-xs text-right text-sm text-white/45 transition-colors duration-300 group-hover:text-[#141414]/70 lg:block">
                    {service.summary}
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-400 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:border-[#141414] group-hover:bg-[#141414] group-hover:text-[#F5CE0A] sm:h-14 sm:w-14">
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current transition-transform duration-400 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:rotate-45" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </span>
                </div>
              </Link>
            </li>
          ))}
          <li className="border-t border-white/12" />
        </ul>
      </div>
    </section>
  );
}
