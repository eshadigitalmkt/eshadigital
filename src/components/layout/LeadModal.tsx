"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { Select } from "@/components/ui/Select";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/lib/seo";

const NOT_SURE = "Not sure yet";

const inputClass =
  "w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-[15px] text-[#141414] placeholder:text-zinc-400 outline-none transition-colors focus:border-[#141414]";
const labelClass = "mb-1.5 block text-xs font-medium uppercase tracking-wide text-zinc-500";

/**
 * Site-wide enquiry popup. Any element with `data-lead` opens it instead of
 * following its link; `data-lead="Branding"` preselects that service.
 */
export function LeadModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [service, setService] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    // Capture phase on document runs before React/Next link handlers on the root.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const trigger = (e.target as Element | null)?.closest<HTMLElement>("[data-lead]");
      if (!trigger) return;
      e.preventDefault();
      e.stopPropagation();
      // A bare `data-lead` renders as "true", so only accept real service names.
      const wanted = trigger.dataset.lead ?? "";
      setService(SERVICES.some((s) => s.title === wanted) ? wanted : "");
      setSent(false);
      dialogRef.current?.showModal();
      document.documentElement.style.overflow = "hidden";
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  const close = () => dialogRef.current?.close();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const mobile = String(data.get("mobile") ?? "");
    const picked = String(data.get("service") ?? "");
    const body = [`Name: ${name}`, `Mobile: ${mobile}`, `Service: ${picked}`].join("\n");
    // shortcut: mailto needs the visitor's email app; swap for an API route / form service to capture leads directly.
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      `New enquiry: ${picked} — ${name}`
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <dialog
      ref={dialogRef}
      data-lenis-prevent
      aria-labelledby="lead-title"
      onClose={() => (document.documentElement.style.overflow = "")}
      onClick={(e) => e.target === dialogRef.current && close()} // backdrop click
      className="lead-modal m-auto w-[calc(100%-2rem)] max-w-md rounded-[28px] bg-[#f9f9f9] p-0 text-[#141414] shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    >
      <div className="relative p-6 sm:p-8">
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-black/5 hover:text-[#141414]"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        {sent ? (
          <div className="flex flex-col items-center py-6 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F5CE0A]">
              <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-[#141414]" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
            <h2 id="lead-title" className="mt-5 font-display text-2xl">Almost done!</h2>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-zinc-600">
              Your email app is open with your details filled in. Hit send and
              we’ll call you back within one business day.
            </p>
            <button type="button" onClick={close} className="mt-6 text-sm font-medium text-[#0F4C3A] underline-offset-4 hover:underline">
              Close
            </button>
          </div>
        ) : (
          <>
            <h2 id="lead-title" className="pr-10 font-display text-3xl leading-tight tracking-[-0.02em]">
              Let’s talk about <span className="text-[#0F4C3A]">your business.</span>
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              Leave your details and we’ll call you back for a free consultation.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
              <div>
                <label htmlFor="lead-name" className={labelClass}>Name</label>
                <input id="lead-name" name="name" required autoComplete="name" placeholder="Your name" className={inputClass} />
              </div>
              <div>
                <label htmlFor="lead-mobile" className={labelClass}>Mobile number</label>
                <input
                  id="lead-mobile"
                  name="mobile"
                  type="tel"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  pattern="[0-9+\s\-]{7,16}"
                  title="Enter a valid mobile number"
                  placeholder="+91 98765 43210"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="lead-service" className={labelClass}>Service</label>
                <Select
                  id="lead-service"
                  name="service"
                  required
                  placeholder="Select a service"
                  options={[...SERVICES.map((s) => s.title), NOT_SURE]}
                  value={service}
                  onChange={setService}
                  className={inputClass}
                />
              </div>
              <ArrowButton type="submit" className="mt-2 self-start">
                Request a call back
              </ArrowButton>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
