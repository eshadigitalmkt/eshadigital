import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { CLIENTS } from "@/data/clients";

function ClientMark({ id }: { id: string }) {
  switch (id) {
    case "aurelia":
      return (
        <svg
          viewBox="0 0 28 28"
          className="h-5 w-5 shrink-0"
          aria-hidden="true"
        >
          <circle
            cx="14"
            cy="14"
            r="9.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
          />
          <path
            d="M14 7.5v13M7.5 14h13"
            stroke="currentColor"
            strokeWidth="1.7"
          />
        </svg>
      );
    case "veloce":
      return (
        <svg
          viewBox="0 0 28 28"
          className="h-5 w-5 shrink-0"
          aria-hidden="true"
        >
          <path d="M5 7l9 14L23 7h-4.5L14 14.5 9.5 7H5z" fill="currentColor" />
        </svg>
      );
    case "kinetix":
      return (
        <svg
          viewBox="0 0 28 28"
          className="h-5 w-5 shrink-0"
          aria-hidden="true"
        >
          <rect x="4" y="6" width="8" height="16" rx="2" fill="currentColor" />
          <path d="M15 6l9 8-9 8V6z" fill="currentColor" opacity="0.65" />
        </svg>
      );
    case "solara":
      return (
        <svg
          viewBox="0 0 28 28"
          className="h-5 w-5 shrink-0"
          aria-hidden="true"
        >
          <circle cx="14" cy="14" r="5.5" fill="currentColor" />
          <circle
            cx="14"
            cy="14"
            r="10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
        </svg>
      );
    case "nori":
      return (
        <svg
          viewBox="0 0 28 28"
          className="h-5 w-5 shrink-0"
          aria-hidden="true"
        >
          <rect x="5" y="5" width="8" height="8" rx="2" fill="currentColor" />
          <rect x="15" y="15" width="8" height="8" rx="2" fill="currentColor" />
          <circle cx="19" cy="9" r="3.8" fill="currentColor" opacity="0.5" />
          <circle cx="9" cy="19" r="3.8" fill="currentColor" opacity="0.5" />
        </svg>
      );
    case "monolith":
      return (
        <svg
          viewBox="0 0 28 28"
          className="h-5 w-5 shrink-0"
          aria-hidden="true"
        >
          <path
            d="M6 22V6h5l3 6 3-6h5v16h-4V12.5L14 19l-4-6.5V22H6z"
            fill="currentColor"
          />
        </svg>
      );
    case "verdant":
      return (
        <svg
          viewBox="0 0 28 28"
          className="h-5 w-5 shrink-0"
          aria-hidden="true"
        >
          <path
            d="M14 4c6 0 10 4 10 10-6 0-10-4-10-10zM4 14c0 6 4 10 10 10 0-6-4-10-10-10z"
            fill="currentColor"
          />
        </svg>
      );
    case "lumen":
      return (
        <svg
          viewBox="0 0 28 28"
          className="h-5 w-5 shrink-0"
          aria-hidden="true"
        >
          <polygon
            points="14,3 24,14 14,25 4,14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
          />
          <circle cx="14" cy="14" r="3.5" fill="currentColor" />
        </svg>
      );
    case "atelier":
      return (
        <svg
          viewBox="0 0 28 28"
          className="h-5 w-5 shrink-0"
          aria-hidden="true"
        >
          <path
            d="M14 5L5 22h4.2l1.8-3.8h6l1.8 3.8H23L14 5zm-1.6 10l1.6-3.6 1.6 3.6h-3.2z"
            fill="currentColor"
          />
        </svg>
      );
    default:
      return (
        <svg
          viewBox="0 0 28 28"
          className="h-5 w-5 shrink-0"
          aria-hidden="true"
        >
          <rect
            x="5"
            y="5"
            width="18"
            height="18"
            rx="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
          />
          <circle cx="14" cy="14" r="3.8" fill="currentColor" />
        </svg>
      );
  }
}

export function ClientsSection() {
  return (
    <section
      aria-labelledby="clients-heading"
      className="w-full pt-6 pb-16 sm:pt-8 sm:pb-20 lg:pt-10 lg:pb-24"
    >
      <Container>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2
            id="clients-heading"
            className="text-xl tracking-[-0.015em] text-[#141414] sm:text-2xl"
          >
            Trusted by brands we&apos;ve helped grow
          </h2>
          <p className="text-xs font-medium tracking-wide text-zinc-500 sm:text-sm">
            Marketing · Social · Logos · Web · E-Commerce
          </p>
        </div>

        <ClientsGrid className="mt-5 sm:mt-6" />
      </Container>
    </section>
  );
}

export function ClientsGrid({ className = "" }: { className?: string }) {
  return (
    /* Architectural Hairline Grid: Mobile 2 (3 rows) | Tablet 3 (3 rows) | Laptop 4 (2 rows) | Desktop 5 (2 rows) */
    <div
      className={`grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-black/[0.08] bg-black/[0.08] sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 ${className}`}
    >
      {CLIENTS.map((client, index) => {
        let visibilityClass = "flex";
        if (index >= 9) {
          visibilityClass = "hidden xl:flex";
        } else if (index === 8) {
          visibilityClass = "hidden sm:flex lg:hidden xl:flex";
        } else if (index >= 6) {
          visibilityClass = "hidden sm:flex";
        }

        return (
          <div
            key={client.id}
            className={`group h-24 items-center justify-center bg-[#f9f9f9] px-5 transition-colors duration-200 hover:bg-white sm:h-28 ${visibilityClass}`}
          >
            {client.logoSrc ? (
              <Image
                src={client.logoSrc}
                alt={client.name}
                width={140}
                height={40}
                className="h-7 w-auto object-contain opacity-75 transition-opacity duration-200 group-hover:opacity-100"
              />
            ) : (
              <div className="flex items-center gap-2.5 text-[#141414]/75 transition-colors duration-200 group-hover:text-[#141414]">
                <ClientMark id={client.id} />
                <span className="text-[15px] font-semibold tracking-tight sm:text-base">
                  {client.name}
                </span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
