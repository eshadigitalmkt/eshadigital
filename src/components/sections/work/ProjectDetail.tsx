"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Project } from "@/types";

export function ProjectDetail({ project, next }: { project: Project; next: Project }) {
  const rootRef = useRef<HTMLElement>(null);
  const words = project.title.split(" ");

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-word]", { yPercent: 110, duration: 0.8, stagger: 0.08 })
        .from("[data-reveal]", { y: 16, opacity: 0, duration: 0.6, stagger: 0.08 }, "-=0.4");

      // Cover opens from a smaller rounded frame to full width as you scroll.
      gsap.fromTo(
        "[data-cover]",
        { clipPath: "inset(6% 8% 6% 8% round 32px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 32px)",
          ease: "none",
          scrollTrigger: { trigger: "[data-cover]", start: "top 85%", end: "top 20%", scrub: true },
        }
      );
      gsap.fromTo(
        "[data-cover-img]",
        { scale: 1.15 },
        { scale: 1, ease: "none", scrollTrigger: { trigger: "[data-cover]", start: "top bottom", end: "bottom top", scrub: true } }
      );

      gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      // Result numbers count up from zero, keeping prefix/suffix (e.g. "+180%", "2.4×").
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const raw = el.dataset.count ?? ""; // not textContent: a dev double-run would read the reset "0"
        const m = raw.match(/^(\D*)([\d.]+)(.*)$/);
        if (!m) return;
        const [, pre, num, post] = m;
        const decimals = num.includes(".") ? num.split(".")[1].length : 0;
        const state = { v: 0 };
        gsap.to(state, {
          v: parseFloat(num),
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => {
            el.textContent = `${pre}${state.v.toFixed(decimals)}${post}`;
          },
        });
      });

      // Gallery images unveil upward and drift.
      gsap.utils.toArray<HTMLElement>("[data-shot]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 85%" } }
        );
        gsap.fromTo(
          el.querySelector("[data-shot-img]"),
          { yPercent: -6 },
          { yPercent: 6, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } }
        );
      });
    },
    { scope: rootRef, dependencies: [project.slug] }
  );

  // Layout: full, half, half, full.
  const shotClass = (i: number) =>
    i % 3 === 0 ? "md:col-span-2 aspect-[16/9]" : "aspect-[4/5]";

  return (
    <article ref={rootRef} className="pt-10 pb-14 sm:pt-16 sm:pb-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Link
          data-reveal
          href="/work"
          className="group inline-flex items-center gap-2 text-sm font-medium text-zinc-500 transition-colors hover:text-[#141414]"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current transition-transform group-hover:-translate-x-1" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5M11 18l-6-6 6-6" />
          </svg>
          All work
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display text-5xl leading-[1] tracking-[-0.035em] text-[#141414] sm:text-7xl lg:text-8xl">
              {words.map((w, i) => (
                <span key={i} className="mr-[0.2em] inline-block overflow-hidden align-bottom">
                  <span data-word className={`inline-block pb-[0.08em] ${i === words.length - 1 ? "text-[#0F4C3A]" : ""}`}>
                    {w}
                  </span>
                </span>
              ))}
            </h1>
            <p data-reveal className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
              {project.summary}
            </p>
          </div>

          <dl data-reveal className="grid grid-cols-3 gap-4 border-t border-zinc-200 pt-5 text-sm lg:col-span-4">
            <div>
              <dt className="text-zinc-400">Client</dt>
              <dd className="mt-1 font-medium text-[#141414]">{project.client}</dd>
            </div>
            <div>
              <dt className="text-zinc-400">Year</dt>
              <dd className="mt-1 font-medium text-[#141414]">{project.year}</dd>
            </div>
            <div>
              <dt className="text-zinc-400">Services</dt>
              <dd className="mt-1 font-medium text-[#141414]">{project.tags.join(", ")}</dd>
            </div>
          </dl>
        </div>

        {/* Cover */}
        <div data-cover className="relative mt-10 aspect-[16/10] overflow-hidden rounded-[32px] bg-zinc-100 sm:mt-14 sm:aspect-[16/8]">
          <div data-cover-img className="absolute inset-0">
            <Image src={project.coverImage} alt={`${project.title} cover`} fill sizes="100vw" preload className="object-cover" />
          </div>
        </div>

        {/* Story */}
        <div className="mt-16 grid grid-cols-1 gap-10 sm:mt-24 md:grid-cols-2 md:gap-16">
          <div data-fade>
            <p className="font-display text-sm text-[#0F4C3A]">01 — The challenge</p>
            <p className="mt-4 font-display text-2xl leading-snug tracking-[-0.02em] text-[#141414] sm:text-3xl">
              {project.challenge}
            </p>
          </div>
          <div data-fade>
            <p className="font-display text-sm text-[#0F4C3A]">02 — Our approach</p>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg">{project.approach}</p>
          </div>
        </div>

        {/* Results */}
        <div data-fade className="mt-16 rounded-[28px] bg-[#141414] p-8 text-white sm:mt-24 sm:rounded-[36px] sm:p-12">
          <p className="font-display text-sm text-[#F5CE0A]">03 — The results</p>
          <dl className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {project.results.map((r) => (
              <div key={r.label} className="border-t border-white/15 pt-5">
                <dd data-count={r.value} className="font-display text-5xl tracking-[-0.03em] sm:text-6xl">
                  {r.value}
                </dd>
                <dt className="mt-2 text-sm text-white/55">{r.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        {/* Gallery */}
        <div className="mt-16 sm:mt-24">
          <p data-fade className="font-display text-sm text-[#0F4C3A]">04 — The work</p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
            {project.gallery.map((src, i) => (
              <div key={src + i} data-shot className={`relative overflow-hidden rounded-[24px] bg-zinc-100 ${shotClass(i)}`}>
                <div data-shot-img className="absolute -inset-y-[8%] inset-x-0">
                  <Image
                    src={src}
                    alt={`${project.title} — work sample ${i + 1}`}
                    fill
                    sizes={i % 3 === 0 ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next project */}
        <Link
          href={`/work/${next.slug}`}
          className="group mt-16 flex flex-col gap-6 border-t border-zinc-200 pt-10 sm:mt-24 md:flex-row md:items-center md:justify-between"
        >
          <div>
            <p className="text-sm text-zinc-400">Next project</p>
            <p className="mt-2 font-display text-4xl tracking-[-0.03em] text-[#141414] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-2 sm:text-6xl">
              {next.title}
            </p>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl md:w-72">
            <Image
              src={next.coverImage}
              alt=""
              fill
              sizes="288px"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-110"
            />
          </div>
        </Link>
      </div>
    </article>
  );
}
