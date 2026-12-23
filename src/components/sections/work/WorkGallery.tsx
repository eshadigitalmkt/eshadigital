"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/data/work";
import { gsap, useGSAP } from "@/lib/gsap";

const FILTERS = ["All", ...Array.from(new Set(PROJECTS.flatMap((p) => p.tags)))];

// Alternating wide/narrow rows: 7-5, 5-7, ...
const span = (i: number) =>
  (Math.floor(i / 2) % 2 === 0) === (i % 2 === 0) ? "md:col-span-7" : "md:col-span-5";

export function WorkGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const xTo = useRef<((v: number) => void) | null>(null);
  const yTo = useRef<((v: number) => void) | null>(null);
  const [filter, setFilter] = useState("All");
  const [hovering, setHovering] = useState(false);

  const shown = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.tags.includes(filter));

  // Intro + cursor setup (once).
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-word]", { yPercent: 110, duration: 0.8, stagger: 0.07 })
        .from("[data-reveal]", { y: 16, opacity: 0, filter: "blur(6px)", duration: 0.6, stagger: 0.08 }, "-=0.4");

      const el = cursorRef.current;
      if (el) {
        gsap.set(el, { xPercent: -50, yPercent: -50 });
        xTo.current = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
        yTo.current = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });
      }
    },
    { scope: sectionRef, dependencies: [] }
  );

  // Cards rise in on load, on scroll, and again whenever the filter changes.
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.utils.toArray<HTMLElement>("[data-project]").forEach((card, i) => {
        gsap.from(card, {
          y: 60,
          opacity: 0,
          duration: 0.9,
          delay: (i % 2) * 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 90%" },
        });
        gsap.fromTo(
          card.querySelector("[data-project-img]"),
          { yPercent: -6 },
          { yPercent: 6, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } }
        );
      });
    },
    { scope: sectionRef, dependencies: [filter], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      onMouseMove={(e) => {
        xTo.current?.(e.clientX);
        yTo.current?.(e.clientY);
      }}
      className="pt-16 pb-14 sm:pt-24 sm:pb-20"
    >
      {/* Cursor label (desktop) */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-40 hidden h-24 w-24 items-center justify-center rounded-full bg-[#F5CE0A] text-center text-xs font-semibold text-[#141414] shadow-[0_10px_30px_rgba(245,206,10,0.45)] transition-[opacity,scale] duration-300 lg:flex ${
          hovering ? "scale-100 opacity-100" : "scale-50 opacity-0"
        }`}
      >
        View
        <br />
        project
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <h1 className="font-display text-4xl leading-[1.06] tracking-[-0.025em] text-[#141414] sm:text-5xl md:text-6xl lg:text-[68px]">
            {["Work", "that", "grows"].map((w) => (
              <span key={w} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
                <span data-word className="inline-block pb-[0.08em]">{w}</span>
              </span>
            ))}
            <span className="inline-block overflow-hidden align-bottom">
              <span data-word className="inline-block pb-[0.08em] text-[#0F4C3A]">brands.</span>
            </span>
          </h1>
          <p data-reveal className="max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base">
            A look at the brands, websites and campaigns we’ve built — and the
            results they delivered. Open any project to see the full story.
          </p>

          {/* Filters */}
          <div data-reveal role="group" aria-label="Filter projects" className="mt-2 flex flex-wrap justify-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  filter === f
                    ? "border-[#141414] bg-[#141414] text-white"
                    : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Projects */}
        <ul className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:mt-16 md:grid-cols-12 md:gap-y-16">
          {shown.map((p, i) => (
            <li key={p.slug} data-project className={`${span(i)} ${i % 2 ? "md:mt-24" : ""}`}>
              <Link
                href={`/work/${p.slug}`}
                onMouseEnter={() => setHovering(true)}
                onMouseLeave={() => setHovering(false)}
                className="group block lg:cursor-none"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-zinc-100 sm:rounded-[28px]">
                  <div data-project-img className="absolute -inset-y-[8%] inset-x-0">
                    <Image
                      src={p.coverImage}
                      alt={`${p.title} — ${p.summary}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 60vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-[#141414] backdrop-blur">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-display text-2xl tracking-[-0.02em] text-[#141414] sm:text-3xl">
                      {p.title}
                    </h2>
                    <p className="mt-1 text-sm text-zinc-600 sm:text-base">{p.summary}</p>
                  </div>
                  <span className="shrink-0 pt-2 text-sm text-zinc-400">{p.year}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
