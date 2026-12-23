"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

interface Step {
  num: string;
  title: string;
  desc: string;
  icon: ReactNode;
}

const STEPS: Step[] = [
  {
    num: "01",
    title: "Understand",
    desc: "We learn about your business and goals.",
    icon: (
      <>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </>
    ),
  },
  {
    num: "02",
    title: "Plan",
    desc: "We create a marketing plan that fits your needs.",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </>
    ),
  },
  {
    num: "03",
    title: "Create",
    desc: "We design content and run marketing campaigns.",
    icon: (
      <>
        <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
        <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
        <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
      </>
    ),
  },
  {
    num: "04",
    title: "Grow",
    desc: "We track results and improve your online growth.",
    icon: (
      <>
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </>
    ),
  },
];

const STEP_H = 300; // viewBox + layout px per step
const VB_W = 800;
const TOTAL = STEPS.length * STEP_H;
const X_RIGHT = 540;
const X_LEFT = 260;

function nodeX(i: number) {
  return i % 2 === 0 ? X_RIGHT : X_LEFT;
}

// Weaving path that passes through each node, bulging between them.
function buildPath() {
  let d = `M ${VB_W / 2} 0`;
  STEPS.forEach((_, i) => {
    const nx = nodeX(i);
    const ny = (i + 0.5) * STEP_H;
    const nextY = (i + 1) * STEP_H;
    d += ` Q ${nx + (nx > VB_W / 2 ? 40 : -40)} ${i * STEP_H + STEP_H * 0.33} ${nx} ${ny}`;
    d += ` Q ${nx + (nx > VB_W / 2 ? -20 : 20)} ${ny + STEP_H * 0.33} ${VB_W / 2} ${nextY}`;
  });
  return d;
}

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const path = pathRef.current;
      const timeline = timelineRef.current;
      if (!path || !timeline) return;

      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReduced) {
        gsap.set(path, { strokeDashoffset: 0 });
        return;
      }

      // Draw the line as the timeline scrolls through the viewport.
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: timeline,
          start: "top 75%",
          end: "bottom 65%",
          scrub: 1,
        },
      });

      // Reveal each step as it enters.
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 82%" },
        });
      });
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-background py-20 text-[#141414] sm:py-28"
    >
      <div className="relative mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#0F4C3A] uppercase">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#F5CE0A]" />
          Our Process
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl leading-[1.05] tracking-tight sm:text-6xl">
          From your idea to real results.
        </h2>
        <p className="mt-4 max-w-xl text-base text-zinc-600 sm:text-lg">
          A simple process to grow your brand online. We plan, create, and
          manage everything from start to finish.
        </p>

        {/* Timeline */}
        <div
          ref={timelineRef}
          className="relative mt-12 w-full sm:mt-16"
          style={{ height: TOTAL }}
        >
          <svg
            viewBox={`0 0 ${VB_W} ${TOTAL}`}
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <path
              ref={pathRef}
              d={buildPath()}
              fill="none"
              stroke="#141414"
              strokeWidth={9}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {STEPS.map((step, i) => {
            const isRight = i % 2 === 0;
            const xPct = (nodeX(i) / VB_W) * 100;
            const topPx = (i + 0.5) * STEP_H;

            return (
              <div key={step.num} data-step>
                {/* Node */}
                <div
                  className="absolute z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#F5CE0A] text-[#141414] shadow-[0_10px_28px_rgba(245,206,10,0.4)]"
                  style={{
                    left: `${xPct}%`,
                    top: `${topPx}px`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <svg viewBox="0 0 24 24" className="h-7 w-7 fill-none stroke-current" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                    {step.icon}
                  </svg>
                </div>

                {/* Text */}
                <div
                  className="absolute z-10"
                  style={{
                    top: `${topPx}px`,
                    transform: "translateY(-50%)",
                    textAlign: isRight ? "left" : "right",
                    ...(isRight
                      ? { left: `calc(${xPct}% + 56px)`, right: "16px" }
                      : { right: `calc(${100 - xPct}% + 56px)`, left: "16px" }),
                  }}
                >
                  <span className="text-sm font-semibold text-[#0F4C3A]">
                    {step.num}
                  </span>
                  <h3 className="mt-1 font-display text-2xl tracking-tight sm:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-600 sm:text-base">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
