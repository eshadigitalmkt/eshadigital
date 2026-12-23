"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";
import { PROJECTS } from "@/data/work";

const PAD = 16; // viewport inset for the expanded panel (px)
const CARD_GRADIENTS = [
  "from-[#0F4C3A] to-[#1b6b53]",
  "from-[#141414] to-[#3a3a3a]",
  "from-[#7a5c00] to-[#F5CE0A]",
  "from-[#2a2a52] to-[#4b4b8f]",
  "from-[#5a1f1f] to-[#9c4a4a]",
  "from-[#1f3a5a] to-[#4a7a9c]",
];

export function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const panel = panelRef.current;
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!panel || !track || !viewport) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReduced) {
        // Static fallback: full panel, horizontally scrollable track.
        gsap.set(panel, {
          inset: PAD,
          left: PAD,
          top: PAD,
          xPercent: 0,
          yPercent: 0,
          width: "auto",
          height: "auto",
          overflowX: "auto",
        });
        gsap.set(headingRef.current, { color: "#ffffff" });
        return;
      }

      // Start as a small rounded square centered on the screen.
      gsap.set(panel, { width: 200, height: 200, xPercent: -50, yPercent: -50 });
      gsap.set(track, { x: 0 });

      const cards = gsap.utils.toArray<HTMLElement>("[data-work-card]", track);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${track.scrollWidth + window.innerHeight}`,
          pin: viewport,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Phase 1: expand the centered box to cover the screen (with padding).
      tl.to(panel, {
        width: () => window.innerWidth - PAD * 2,
        height: () => window.innerHeight - PAD * 2,
        duration: 1,
        ease: "power2.inOut",
      });
      // Heading flips to white as the dark box grows behind it.
      tl.to(headingRef.current, { color: "#ffffff", duration: 1, ease: "power2.inOut" }, 0);

      // Phase 2: slide the projects right-to-left, rising up as they enter.
      tl.to(
        track,
        {
          x: () =>
            -Math.max(
              0,
              track.scrollWidth - (window.innerWidth - PAD * 2) + PAD
            ),
          duration: 2.6,
          ease: "none",
        },
        ">-0.1"
      );

      tl.from(
        cards,
        {
          yPercent: 28,
          opacity: 0,
          stagger: { amount: 1.8 },
          ease: "power2.out",
          duration: 2.6,
        },
        "<"
      );

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <section ref={sectionRef} className="relative w-full">
      <div
        ref={viewportRef}
        className="relative h-screen w-full overflow-hidden bg-background"
      >
        {/* Heading pinned to the top-center; flips to white as the box grows */}
        <div
          ref={headingRef}
          className="pointer-events-none absolute top-28 left-1/2 z-30 -translate-x-1/2 text-center text-[#141414] sm:top-32"
        >

          <h2 className="mt-2 font-display text-3xl tracking-tight sm:text-5xl">
            Projects we&rsquo;re proud of.
          </h2>
        </div>

        <div
          ref={panelRef}
          className="absolute top-1/2 left-1/2 overflow-hidden rounded-[28px] bg-[#141414] shadow-[0_30px_80px_rgba(0,0,0,0.3)]"
        >
          {/* Horizontal project track */}
          <div className="flex h-full items-center">
            <div
              ref={trackRef}
              className="flex h-full w-max items-center gap-5 px-6 pt-24 pb-8 will-change-transform sm:gap-7 sm:px-10"
            >
              {PROJECTS.map((project, index) => (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  data-work-card
                  className={`group relative flex h-[clamp(300px,58vh,520px)] w-[clamp(250px,34vw,440px)] shrink-0 flex-col justify-end overflow-hidden rounded-3xl bg-gradient-to-br p-6 will-change-transform sm:p-8 ${CARD_GRADIENTS[index % CARD_GRADIENTS.length]}`}
                >
                  {project.coverImage && (
                    <Image
                      src={project.coverImage}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 80vw, 440px"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-105"
                    />
                  )}
                  <span className="absolute top-6 left-6 text-sm font-semibold text-white/50 sm:top-8 sm:left-8">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="relative z-10">
                    <div className="mb-3 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="font-display text-2xl tracking-tight text-white sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 max-w-xs text-sm text-white/70">
                      {project.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
