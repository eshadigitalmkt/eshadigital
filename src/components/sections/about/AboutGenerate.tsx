"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";

const OUTCOMES = [
  { title: "Brand Visibility", text: "Help more people discover your business." },
  { title: "Customer Reach", text: "Connect your brand with the right audience." },
  { title: "Digital Presence", text: "Build a professional and consistent online identity." },
  { title: "Business Enquiries", text: "Turn online visitors into potential customers." },
  { title: "Revenue Opportunities", text: "Create digital strategies that support business growth." },
];

// The first 5 photos pair with the outcomes above (same index); the rest are decoration.
// Swap src paths here when final visuals are ready.
const PHOTOS = [
  { src: "/images/hero/hero-marketing.jpg", pos: "top-[14%] left-[3%] md:left-[6%]", size: "w-16 h-20 md:w-28 md:h-36", speed: 60 },
  { src: "/images/hero/hero-social.jpg", pos: "top-[12%] right-[3%] md:right-[8%]", size: "w-16 h-20 md:w-32 md:h-40", speed: 90 },
  { src: "/images/hero/hero-branding.jpg", pos: "bottom-[8%] left-[4%] md:left-[10%]", size: "w-16 h-20 md:w-28 md:h-36", speed: 120 },
  { src: "/images/hero/hero-websites.jpg", pos: "bottom-[10%] right-[4%] md:right-[6%]", size: "w-16 h-20 md:w-32 md:h-40", speed: 70 },
  { src: "/images/hero/hero-ecomm.jpg", pos: "top-[44%] right-[16%] hidden lg:block", size: "w-20 h-24", speed: 140 },
  { src: "/images/hero/hero-creative.jpg", pos: "top-[48%] left-[15%] hidden lg:block", size: "w-16 h-20", speed: 110 },
  { src: "/images/hero/hero-mobile-shop.jpg", pos: "top-[22%] left-[26%] hidden md:block", size: "w-14 h-20", speed: 50 },
];

const lineTone = (d: number) =>
  d === 0 ? "text-[#141414]" : d === 1 ? "text-zinc-400" : "text-zinc-200";

export function AboutGenerate() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const n = OUTCOMES.length;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${n * 55}%`,
          pin: true,
          scrub: 0.6,
          onUpdate: (self) => setActive(Math.min(n - 1, Math.floor(self.progress * n))),
        },
      });

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // Photos drift upward at different speeds for depth.
      gsap.utils.toArray<HTMLElement>("[data-float]").forEach((el, i) => {
        tl.to(el, { y: -PHOTOS[i].speed, ease: "none" }, 0);
      });
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex h-svh w-full flex-col items-center justify-center overflow-hidden bg-background px-6"
    >
      {/* Scattered photos */}
      {PHOTOS.map((p, i) => {
        const isActive = i === active;
        const isPaired = i < OUTCOMES.length;
        return (
          <div key={p.src} data-float aria-hidden="true" className={`absolute ${p.pos}`}>
            <div
              className={`relative overflow-hidden rounded-lg shadow-lg transition-[filter,opacity,transform] duration-500 ${p.size} ${
                isActive
                  ? "scale-110 opacity-100 grayscale-0"
                  : isPaired
                    ? "opacity-60 grayscale"
                    : "opacity-40 grayscale"
              }`}
            >
              <Image src={p.src} alt="" fill sizes="128px" className="object-cover" />
            </div>
          </div>
        );
      })}

      {/* Header */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <span aria-hidden="true" className="h-10 w-px bg-zinc-300 sm:h-14" />
        <h2 className="mt-5 max-w-md font-display text-xl leading-snug tracking-[-0.02em] text-balance text-[#141414] sm:text-2xl">
          More than just an online presence.{" "}
          <span className="text-[#0F4C3A]">We focus on business growth.</span>
        </h2>
      </div>

      {/* Outcome stack */}
      <ol className="relative z-10 mt-10 flex flex-col items-center gap-3 text-center sm:mt-12 sm:gap-5">
        {OUTCOMES.map((o, i) => (
          <li
            key={o.title}
            aria-current={i === active ? "true" : undefined}
            className={`font-display text-3xl tracking-[-0.025em] transition-colors duration-500 sm:text-5xl ${lineTone(
              Math.abs(i - active)
            )}`}
          >
            {o.title}
            {i === active && <span className="text-[#F5CE0A]">.</span>}
          </li>
        ))}
      </ol>

      {/* Active description */}
      <div className="relative z-10 mt-8 flex flex-col items-center gap-2 text-center sm:mt-10">
        <span className="font-display text-xs tracking-widest text-zinc-400">
          {String(active + 1).padStart(2, "0")} / {String(OUTCOMES.length).padStart(2, "0")}
        </span>
        <p key={active} aria-live="polite" className="max-w-sm motion-safe:animate-[fadeIn_0.5s_ease] text-sm text-zinc-600 sm:text-base">
          {OUTCOMES[active].text}
        </p>
      </div>
    </section>
  );
}
