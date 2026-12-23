"use client";

import { useState } from "react";
import type { FaqItem } from "@/data/faqs";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul className="space-y-4">
      {items.map((faq, i) => {
        const isOpen = open === i;
        return (
          <li key={faq.question}>
            <div
              className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                isOpen
                  ? "border-[#141414] shadow-[0_18px_44px_rgba(0,0,0,0.12)]"
                  : "border-black/10 hover:border-black/25"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center gap-5 px-5 py-5 text-left sm:px-6"
              >
                <span
                  className={`font-display text-2xl font-bold tracking-tight transition-colors ${
                    isOpen ? "text-[#0F4C3A]" : "text-[#141414]"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 text-base font-medium text-[#141414] sm:text-lg">
                  {faq.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                    isOpen ? "bg-[#F5CE0A] text-[#141414]" : "bg-[#141414] text-white"
                  }`}
                >
                  <span className="absolute h-0.5 w-3.5 rounded bg-current" />
                  <span
                    className={`absolute h-3.5 w-0.5 rounded bg-current transition-transform duration-300 ${
                      isOpen ? "scale-y-0" : "scale-y-100"
                    }`}
                  />
                </span>
              </button>

              <div
                id={`faq-panel-${i}`}
                role="region"
                className="grid transition-[grid-template-rows] duration-300 ease-out"
                style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <p
                    className={`px-5 pb-6 pl-[3.75rem] text-[15px] leading-relaxed text-zinc-600 transition-opacity duration-300 sm:px-6 sm:pl-[4.25rem] ${
                      isOpen ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
