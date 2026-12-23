"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const STEPS: { title: string; text: string; icon: ReactNode }[] = [
  {
    title: "Schedule a Call",
    text: "Let’s start with a conversation. Tell us about your business, your goals, and what you’re looking to achieve.",
    icon: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
    ),
  },
  {
    title: "Understand Your Business",
    text: "We understand your services, target audience, requirements, and current challenges.",
    icon: (
      <>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </>
    ),
  },
  {
    title: "Plan the Strategy",
    text: "We create a practical digital strategy based on your business goals and requirements.",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8" />
      </>
    ),
  },
  {
    title: "Design & Build",
    text: "We bring the strategy to life through branding, website development, and digital marketing.",
    icon: (
      <>
        <path d="M12 2 2 7l10 5 10-5-10-5z" />
        <path d="m2 17 10 5 10-5" />
        <path d="m2 12 10 5 10-5" />
      </>
    ),
  },
  {
    title: "Launch & Track",
    text: "We launch your digital presence, monitor progress, and identify opportunities to improve.",
    icon: (
      <>
        <path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z" />
        <path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5" />
      </>
    ),
  },
];

const VB_W = 1000;

// Layout in viewBox units; y is 1:1 with CSS px because the box height equals TOTAL.
function layout(mobile: boolean) {
  const stepH = mobile ? 230 : 250;
  const total = STEPS.length * stepH + 90;
  const nodes = STEPS.map((_, i) => ({
    x: mobile ? (i % 2 ? 150 : 90) : i % 2 ? 380 : 620,
    y: (i + 0.5) * stepH,
  }));
  const start = { x: mobile ? 120 : 500, y: 0 };
  const end = { x: mobile ? 120 : 500, y: total - 30 };
  // Vertical-tangent cubics keep y monotonic, which the node lookup below relies on.
  let d = `M ${start.x} ${start.y}`;
  let prev = start;
  for (const p of [...nodes, end]) {
    const my = (p.y - prev.y) / 2;
    d += ` C ${prev.x} ${prev.y + my} ${p.x} ${p.y - my} ${p.x} ${p.y}`;
    prev = p;
  }
  return { total, nodes, end, d };
}

export function AboutProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [mobile, setMobile] = useState(false);
  const [reached, setReached] = useState(0); // steps the line has passed (0..5, 6 = finished)

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { total, nodes, end, d } = layout(mobile);

  useGSAP(
    () => {
      const path = pathRef.current;
      const dot = dotRef.current;
      if (!path || !dot) return;

      const len = path.getTotalLength();
      // Path length at which each node is reached (binary search on y).
      const stops = [...nodes, end].map(({ y }) => {
        let lo = 0;
        let hi = len;
        for (let k = 0; k < 24; k++) {
          const mid = (lo + hi) / 2;
          if (path.getPointAtLength(mid).y < y) lo = mid;
          else hi = mid;
        }
        return hi;
      });

      const render = (p: number) => {
        const l = len * p;
        gsap.set(path, { strokeDashoffset: len - l });
        const pt = path.getPointAtLength(l);
        gsap.set(dot, { left: `${(pt.x / VB_W) * 100}%`, top: pt.y });
        setReached(stops.filter((s) => l >= s - 2).length);
      };

      gsap.set(path, { strokeDasharray: len });

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        render(1);
        gsap.set(dot, { autoAlpha: 0 });
        return;
      }

      render(0);
      const state = { p: 0 };
      gsap.to(state, {
        p: 1,
        ease: "none",
        onUpdate: () => render(state.p),
        scrollTrigger: {
          trigger: boxRef.current,
          start: "top 65%",
          end: "bottom 65%",
          scrub: 0.8,
        },
      });

      gsap.from("[data-head]", {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
      });
    },
    { scope: sectionRef, dependencies: [mobile], revertOnUpdate: true }
  );

  return (
    <section ref={sectionRef} className="overflow-hidden py-14 sm:py-20">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2
            data-head
            className="font-display text-3xl leading-[1.08] tracking-[-0.025em] text-balance text-[#141414] sm:text-4xl lg:text-5xl"
          >
            A simple process.{" "}
            <span className="text-[#0F4C3A]">
              From your business idea to the digital world.
            </span>
          </h2>
          <p data-head className="mt-4 text-sm text-zinc-500 sm:text-base">
            Scroll to follow the journey.
          </p>
        </div>

        {/* Journey */}
        <div ref={boxRef} className="relative mt-10 sm:mt-14" style={{ height: total }}>
          <svg
            viewBox={`0 0 ${VB_W} ${total}`}
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {/* Full route, faint */}
            <path
              d={d}
              fill="none"
              stroke="#d4d4d8"
              strokeWidth={2}
              strokeDasharray="6 8"
              vectorEffect="non-scaling-stroke"
            />
            {/* Travelled route */}
            <path
              ref={pathRef}
              d={d}
              fill="none"
              stroke="#141414"
              strokeWidth={4}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Travelling dot */}
          <div
            ref={dotRef}
            aria-hidden="true"
            className="absolute z-20 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5CE0A] shadow-[0_0_0_6px_rgba(245,206,10,0.25),0_0_24px_rgba(245,206,10,0.8)]"
          />

          <ol>
            {STEPS.map((step, i) => {
              const n = nodes[i];
              const on = reached > i;
              const xPct = (n.x / VB_W) * 100;
              const textOnRight = mobile || n.x > VB_W / 2;
              const gap = mobile ? 40 : 52;

              return (
                <li key={step.title}>
                  {/* Node */}
                  <div
                    className={`absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-all duration-500 ${
                      mobile ? "h-12 w-12" : "h-16 w-16"
                    } ${
                      on
                        ? "scale-100 border-[#F5CE0A] bg-[#F5CE0A] text-[#141414] shadow-[0_10px_28px_rgba(245,206,10,0.45)]"
                        : "scale-90 border-zinc-200 bg-white text-zinc-400"
                    }`}
                    style={{ left: `${xPct}%`, top: n.y }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className={`fill-none stroke-current ${mobile ? "h-5 w-5" : "h-7 w-7"}`}
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {step.icon}
                    </svg>
                  </div>

                  {/* Copy */}
                  <div
                    className={`absolute z-10 -translate-y-1/2 transition-all duration-500 ${
                      on ? "opacity-100" : "translate-x-0 opacity-35"
                    }`}
                    style={{
                      top: n.y,
                      textAlign: textOnRight ? "left" : "right",
                      ...(textOnRight
                        ? { left: `calc(${xPct}% + ${gap}px)`, right: 0 }
                        : { right: `calc(${100 - xPct}% + ${gap}px)`, left: 0 }),
                    }}
                  >
                    <span className="font-display text-sm text-[#0F4C3A]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-1 font-display text-xl tracking-[-0.02em] text-[#141414] sm:text-3xl">
                      {step.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base ${
                        textOnRight ? "" : "ml-auto"
                      } max-w-sm`}
                    >
                      {step.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Finish */}
          <div
            aria-hidden="true"
            className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 text-3xl text-[#F5CE0A] transition-all duration-500 ${
              reached > STEPS.length ? "scale-100 opacity-100" : "scale-50 opacity-0"
            }`}
            style={{ left: `${(end.x / VB_W) * 100}%`, top: end.y }}
          >
            ✦
          </div>
        </div>
      </div>
    </section>
  );
}
