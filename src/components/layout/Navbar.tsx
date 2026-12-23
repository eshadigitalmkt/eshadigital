"use client";

import {
  Suspense,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRightIcon,
  type ArrowRightIconHandle,
} from "@animateicons/react/lucide/arrow-right-icon";
import { HouseIcon } from "@animateicons/react/lucide/house-icon";
import { LayersIcon } from "@animateicons/react/lucide/layers-icon";
import { LayoutGridIcon } from "@animateicons/react/lucide/layout-grid-icon";
import { MailIcon } from "@animateicons/react/lucide/mail-icon";
import { MenuIcon, type MenuIconHandle } from "@animateicons/react/lucide/menu-icon";
import { UserRoundIcon } from "@animateicons/react/lucide/user-round-icon";
import { gsap } from "@/lib/gsap";
import { NAV_ITEMS } from "@/data/navigation";

type AnimatedIconHandle = {
  startAnimation: () => void;
  stopAnimation: () => void;
};

type AnimatedIconProps = {
  size?: number;
  className?: string;
};

type AnimatedIconComponent = ForwardRefExoticComponent<
  AnimatedIconProps & RefAttributes<AnimatedIconHandle>
>;

const NAV_ICONS: Record<string, AnimatedIconComponent> = {
  "/": HouseIcon,
  "/work": LayoutGridIcon,
  "/services": LayersIcon,
  "/about": UserRoundIcon,
  "/contact": MailIcon,
};

function GooeyBridge() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 56"
      className="pointer-events-none -mx-3 h-14 w-10 shrink-0 select-none fill-[#141414] sm:-mx-3.5 sm:h-16 sm:w-[46px]"
    >
      <path d="M 2 28 L 4 8.4 C 9 13.5, 15 16.5, 20 16.5 C 25 16.5, 31 13.5, 36 8.4 L 38 28 L 36 47.6 C 31 42.5, 25 39.5, 20 39.5 C 15 39.5, 9 42.5, 4 47.6 Z" />
    </svg>
  );
}

function resolveActiveHref(pathname: string | null): string | null {
  if (!pathname) return null;
  if (pathname === "/") return "/";
  const match = NAV_ITEMS.find(
    (item) =>
      item.href !== "/" &&
      (pathname === item.href || pathname.startsWith(`${item.href}/`))
  );
  return match?.href ?? null;
}

function NavbarShell({ pathname }: { pathname: string | null }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [optimistic, setOptimistic] = useState<{
    target: string;
    fromPathname: string | null;
  } | null>(null);

  const navListRef = useRef<HTMLUListElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const iconRefs = useRef<Record<string, AnimatedIconHandle | null>>({});
  const ctaArrowRef = useRef<ArrowRightIconHandle>(null);
  const menuIconRef = useRef<MenuIconHandle>(null);
  const hasPositionedRef = useRef(false);
  const activeHrefRef = useRef<string | null>(null);

  const activeHref =
    optimistic && optimistic.fromPathname === pathname
      ? optimistic.target
      : resolveActiveHref(pathname);

  useLayoutEffect(() => {
    activeHrefRef.current = activeHref;
    const listEl = navListRef.current;
    const pill = pillRef.current;
    if (!listEl || !pill) return;

    if (!activeHref) {
      gsap.set(pill, { opacity: 0 });
      hasPositionedRef.current = false;
      return;
    }

    const targetEl = linkRefs.current[activeHref];
    if (!targetEl) return;

    const listRect = listEl.getBoundingClientRect();
    const targetRect = targetEl.getBoundingClientRect();
    const x = targetRect.left - listRect.left;
    const width = targetRect.width;

    if (width <= 0) return;

    if (!hasPositionedRef.current) {
      gsap.set(pill, { x, width, opacity: 1 });
      hasPositionedRef.current = true;
      return;
    }

    gsap.killTweensOf(pill);
    gsap.to(pill, {
      x,
      width,
      opacity: 1,
      duration: 0.55,
      ease: "back.out(1.15)",
    });

    iconRefs.current[activeHref]?.startAnimation();
  }, [activeHref]);

  useEffect(() => {
    const handleResize = () => {
      const listEl = navListRef.current;
      const pill = pillRef.current;
      const currentHref = activeHrefRef.current;
      if (!listEl || !pill || !currentHref) return;

      const targetEl = linkRefs.current[currentHref];
      if (!targetEl) return;

      const listRect = listEl.getBoundingClientRect();
      const targetRect = targetEl.getBoundingClientRect();
      if (targetRect.width <= 0) return;

      gsap.set(pill, {
        x: targetRect.left - listRect.left,
        width: targetRect.width,
        opacity: 1,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNavigate = (href: string) => {
    if (pathname !== href) {
      setOptimistic({ target: href, fromPathname: pathname });
    }
  };

  return (
    <header className="sticky top-2 z-50 w-full px-3 sm:px-4">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center">
        {/* Unified Gooey Pill Navbar (Mobile, Tablet & Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-center"
        >
          {/* Left Pill: Brand Logo */}
          <Link
            href="/"
            aria-label="Esha Home"
            onClick={() => {
              handleNavigate("/");
              setMobileOpen(false);
            }}
            className="relative z-10 flex h-14 shrink-0 items-center justify-center rounded-full bg-[#141414] px-4 shadow-[0_12px_32px_rgba(0,0,0,0.22)] transition-transform duration-200 hover:scale-[1.02] sm:h-16 sm:px-6"
          >
            <Image
              src="/EshaLogoWhite.png"
              alt="Esha Digital Marketing"
              width={3670}
              height={1847}
              priority
              className="h-7 w-auto object-contain sm:h-9"
            />
          </Link>

          <GooeyBridge />

          {/* Center Pill (Mobile & Tablet): Menu Trigger */}
          <div className="relative z-10 flex h-14 shrink-0 items-center rounded-full bg-[#141414] p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.22)] sm:h-16 lg:hidden">
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
              onMouseEnter={() => menuIconRef.current?.startAnimation()}
              onMouseLeave={() => menuIconRef.current?.stopAnimation()}
              className="flex h-11 items-center gap-2.5 rounded-full border border-white/10 px-5 text-sm font-medium tracking-tight text-white transition-colors hover:bg-white/5 sm:h-13 sm:px-6 sm:text-[15px]"
            >
              <span>Menu</span>
              <MenuIcon ref={menuIconRef} size={17} />
            </button>
          </div>

          {/* Center Pill (Desktop): Navigation Links with Fluid Sliding Pill */}
          <ul
            ref={navListRef}
            className="relative z-10 hidden h-16 items-center rounded-full bg-[#141414] p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.22)] lg:flex"
          >
            <span
              ref={pillRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-1.5 bottom-1.5 left-0 z-0 rounded-full bg-white opacity-0 shadow-sm will-change-transform"
            />

            {NAV_ITEMS.map((item, index) => {
              const active = activeHref === item.href;
              const prevActive =
                index > 0 && activeHref === NAV_ITEMS[index - 1].href;
              const showDivider = index > 0 && !active && !prevActive;
              const Icon = NAV_ICONS[item.href];

              return (
                <li key={item.href} className="flex items-center">
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className={`mx-0.5 h-4 w-px bg-white/15 transition-opacity duration-200 ${showDivider ? "opacity-100" : "opacity-0"
                        }`}
                    />
                  )}
                  <Link
                    ref={(el) => {
                      linkRefs.current[item.href] = el;
                    }}
                    href={item.href}
                    onClick={() => handleNavigate(item.href)}
                    onMouseEnter={() => {
                      if (active) {
                        iconRefs.current[item.href]?.startAnimation();
                      }
                    }}
                    onMouseLeave={() => {
                      if (active) {
                        iconRefs.current[item.href]?.stopAnimation();
                      }
                    }}
                    className={`relative z-10 flex h-13 items-center gap-2 rounded-full px-5.5 text-[15px] font-medium tracking-tight transition-colors duration-300 ${active
                        ? "text-[#141414]"
                        : "text-zinc-300 hover:text-white"
                      }`}
                  >
                    {active && Icon && (
                      <Icon
                        ref={(el) => {
                          iconRefs.current[item.href] = el;
                        }}
                        size={17}
                        className="shrink-0"
                      />
                    )}
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <GooeyBridge />

          {/* Right Pill: Book a free call CTA (Arrow-only on Mobile, Full Pill + Arrow on Tablet & Desktop) */}
          <div className="relative z-10 flex h-14 shrink-0 items-center rounded-full bg-[#141414] p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.22)] sm:h-16">
            <Link
              href="/contact"
              data-lead
              aria-label="Book a free call"
              onClick={() => {
                handleNavigate("/contact");
                setMobileOpen(false);
              }}
              onMouseEnter={() => ctaArrowRef.current?.startAnimation()}
              onMouseLeave={() => ctaArrowRef.current?.stopAnimation()}
              className="group flex h-11 items-center gap-2 rounded-full bg-[#F5CE0A] pl-1 pr-1 text-[15px] font-semibold tracking-tight text-[#141414] transition-[gap,background-color] duration-200 hover:gap-3 hover:bg-[#f8d838] sm:h-13 sm:pl-6 lg:text-base"
            >
              <span className="hidden sm:inline">Book a free call</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#141414] text-[#f9f9f9] transition-transform duration-200 group-hover:scale-105 sm:h-11 sm:w-11">
                <ArrowRightIcon ref={ctaArrowRef} size={18} />
              </span>
            </Link>
          </div>
        </nav>

        {/* Mobile & Tablet Dropdown Menu */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="mt-2.5 w-full max-w-sm rounded-3xl bg-[#141414] p-3 shadow-[0_16px_40px_rgba(0,0,0,0.28)] lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const active = activeHref === item.href;
                const Icon = NAV_ICONS[item.href];
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => {
                        handleNavigate(item.href);
                        setMobileOpen(false);
                      }}
                      className={`flex items-center gap-2.5 rounded-full px-4 py-3 text-sm font-medium transition-colors ${active
                          ? "bg-white text-[#141414]"
                          : "text-zinc-300 hover:bg-white/10 hover:text-white"
                        }`}
                    >
                      {active && Icon && <Icon size={16} />}
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}

function NavbarInteractive() {
  const pathname = usePathname();
  return <NavbarShell pathname={pathname} />;
}

export function Navbar() {
  return (
    <Suspense fallback={<NavbarShell pathname={null} />}>
      <NavbarInteractive />
    </Suspense>
  );
}
