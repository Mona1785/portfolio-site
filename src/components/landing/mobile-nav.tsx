"use client";

import { useEffect, useRef, useState } from "react";
import { openContactDialog } from "@/components/layout/contact-dialog";

export function MobileNav() {
  const itemClass = "block w-full px-5 py-3 text-left text-base font-medium text-white transition hover:bg-white/10";
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function handleClickOutside(event: MouseEvent) {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative md:hidden">
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-haspopup="true"
        className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-white/10"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={open ? "text-[#A5AAFF]" : "text-white"}
        >
          <path
            d="M4 7h16M4 12h16M4 17h16"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {open ? (
        <div
          role="menu"
          aria-label="Navigation menu"
          className="absolute right-0 top-14 z-50 w-44 overflow-hidden rounded-xl border border-white/12 bg-[#1c1c1f] shadow-lg"
        >
          <a
            href="https://www.linkedin.com/in/mominarehman/"
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            onClick={() => setOpen(false)}
            className={itemClass}
          >
            LinkedIn
          </a>
          <div className="mx-5 h-px bg-white/12" />
          <button
            type="button"
            role="menuitem"
            aria-haspopup="dialog"
            onClick={() => {
              // This item goes away with the menu, so hand focus to the menu
              // button first. The pop-up returns it there when it closes.
              toggleRef.current?.focus();
              setOpen(false);
              openContactDialog();
            }}
            className={`${itemClass} cursor-pointer`}
          >
            Contact me
          </button>
        </div>
      ) : null}
    </div>
  );
}
