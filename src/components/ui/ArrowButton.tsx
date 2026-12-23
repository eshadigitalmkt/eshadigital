import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "secondary";

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

type ArrowButtonProps =
  | (BaseProps & { href: string } & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className">)
  | (BaseProps & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className">);

const BASE =
  "group inline-flex items-center gap-2 rounded-full py-1 pl-5 pr-1 text-sm font-semibold tracking-tight transition-[gap,background-color,box-shadow] duration-200 hover:gap-3 sm:text-base";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-[#F5CE0A] text-[#141414] shadow-[0_10px_28px_rgba(245,206,10,0.34)] hover:bg-[#f8d838]",
  secondary: "border border-black/15 text-[#141414] hover:bg-black/5",
};

function Arrow() {
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#141414] transition-transform duration-200 group-hover:scale-110 sm:h-10 sm:w-10">
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 fill-none stroke-[#f9f9f9]"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

export function ArrowButton({
  children,
  variant = "primary",
  className = "",
  href,
  ...rest
}: ArrowButtonProps) {
  const cls = `${BASE} ${VARIANTS[variant]} ${className}`.trim();

  if (href) {
    return (
      <Link {...(rest as Omit<ComponentPropsWithoutRef<typeof Link>, "href">)} href={href} className={cls}>
        {children}
        <Arrow />
      </Link>
    );
  }

  return (
    <button className={cls} {...(rest as ComponentPropsWithoutRef<"button">)}>
      {children}
      <Arrow />
    </button>
  );
}
