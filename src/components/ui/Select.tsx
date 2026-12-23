"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

interface SelectProps {
  id?: string;
  name: string;
  options: string[];
  placeholder?: string;
  required?: boolean;
  value?: string; // controlled
  defaultValue?: string; // uncontrolled
  onChange?: (value: string) => void;
  theme?: "light" | "dark";
  /** Classes for the trigger, so it matches the form's other inputs. */
  className?: string;
}

const PANEL = {
  light: "border-zinc-200 bg-white text-[#141414] shadow-[0_20px_50px_rgba(0,0,0,0.15)]",
  dark: "border-white/10 bg-[#1e1e1e] text-white shadow-[0_20px_50px_rgba(0,0,0,0.5)]",
};
const ACTIVE = { light: "bg-zinc-100", dark: "bg-white/[0.08]" };
const CHECK = { light: "stroke-[#0F4C3A]", dark: "stroke-[#F5CE0A]" };
const MUTED = { light: "text-zinc-400", dark: "text-white/35" };

export function Select({
  id,
  name,
  options,
  placeholder = "Select an option",
  required,
  value,
  defaultValue = "",
  onChange,
  theme = "light",
  className = "",
}: SelectProps) {
  const autoId = useId();
  const baseId = id ?? autoId;
  const listId = `${baseId}-list`;
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const [inner, setInner] = useState(defaultValue);
  const selected = value ?? inner;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [up, setUp] = useState(false);

  const choose = (v: string) => {
    if (value === undefined) setInner(v);
    onChange?.(v);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const openList = () => {
    // Flip upward if the list would be clipped by the viewport or an enclosing dialog.
    const r = buttonRef.current!.getBoundingClientRect();
    const bottom = rootRef.current!.closest("dialog")?.getBoundingClientRect().bottom ?? window.innerHeight;
    const need = Math.min(listRef.current!.scrollHeight, 240) + 8; // 240 = max-h-60
    setUp(bottom - r.bottom < need && r.top > bottom - r.bottom);
    setActive(Math.max(0, options.indexOf(selected)));
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    listRef.current?.focus();
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  useEffect(() => {
    if (open) listRef.current?.querySelector(`[data-i="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const onButtonKey = (e: KeyboardEvent) => {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      openList();
    }
  };

  const onListKey = (e: KeyboardEvent) => {
    const last = options.length - 1;
    const keys: Record<string, () => void> = {
      ArrowDown: () => setActive((a) => Math.min(last, a + 1)),
      ArrowUp: () => setActive((a) => Math.max(0, a - 1)),
      Home: () => setActive(0),
      End: () => setActive(last),
      Enter: () => choose(options[active]),
      " ": () => choose(options[active]),
      Escape: () => {
        setOpen(false);
        buttonRef.current?.focus();
      },
    };
    if (keys[e.key]) {
      e.preventDefault();
      e.stopPropagation(); // keep Esc from also closing a parent dialog
      keys[e.key]();
    } else if (e.key === "Tab") {
      setOpen(false);
    } else if (e.key.length === 1) {
      // Typeahead: jump to the next option starting with that letter.
      const k = e.key.toLowerCase();
      const order = [...options.slice(active + 1), ...options.slice(0, active + 1)];
      const hit = order.find((o) => o.toLowerCase().startsWith(k));
      if (hit) setActive(options.indexOf(hit));
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        id={baseId}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onButtonKey}
        className={`flex items-center justify-between gap-3 text-left ${className}`}
      >
        <span className={`truncate ${selected ? "" : MUTED[theme]}`}>{selected || placeholder}</span>
        <svg
          viewBox="0 0 24 24"
          className={`h-4 w-4 shrink-0 fill-none stroke-current opacity-60 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {/* Carries the value into FormData and triggers native required validation. */}
      <input
        tabIndex={-1}
        aria-hidden="true"
        name={name}
        value={selected}
        required={required}
        onChange={() => {}}
        onFocus={() => buttonRef.current?.focus()}
        className="pointer-events-none absolute bottom-0 left-4 h-px w-px opacity-0"
      />

      <ul
        ref={listRef}
        id={listId}
        role="listbox"
        tabIndex={-1}
        aria-labelledby={baseId}
        aria-activedescendant={open ? `${baseId}-opt-${active}` : undefined}
        onKeyDown={onListKey}
        className={`absolute right-0 left-0 z-50 max-h-60 overflow-auto rounded-2xl border p-1.5 outline-none transition-[opacity,transform] duration-200 ease-out ${
          PANEL[theme]
        } ${up ? "bottom-full mb-2 origin-bottom" : "top-full mt-2 origin-top"} ${
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0"
        }`}
      >
        {options.map((o, i) => {
          const isSel = o === selected;
          return (
            <li
              key={o}
              id={`${baseId}-opt-${i}`}
              data-i={i}
              role="option"
              aria-selected={isSel}
              onPointerEnter={() => setActive(i)}
              onClick={() => choose(o)}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-[15px] transition-colors ${
                i === active ? ACTIVE[theme] : ""
              }`}
            >
              {o}
              {isSel && (
                <svg viewBox="0 0 24 24" className={`h-4 w-4 shrink-0 fill-none ${CHECK[theme]}`} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
