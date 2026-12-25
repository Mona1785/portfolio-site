"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Tone } from "@/components/layout/site-header";

export function MobileNav({ tone = "light" }: { tone?: Tone }) {
  const dark = tone === "dark";
  const itemClass = `block px-5 py-3 text-base font-medium transition ${dark ? "text-white hover:bg-white/10" : "text-[#151515] hover:bg-[#151515]/5"}`;
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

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
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-haspopup="true"
        className={`flex h-10 w-10 items-center justify-center rounded-md transition ${dark ? "hover:bg-white/10" : "hover:bg-[#151515]/5"}`}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={
            dark
              ? open
                ? "text-[#888FFF]"
                : "text-white"
              : open
                ? "text-[#6C5CE7]"
                : "text-[#151515]"
          }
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
          className={`absolute right-0 top-12 z-50 w-44 overflow-hidden rounded-xl border shadow-lg ${dark ? "border-white/12 bg-[#1c1c1f]" : "border-[#151515]/10 bg-white"}`}
        >
          <Link
            href="/#work"
            role="menuitem"
            onClick={() => setOpen(false)}
            className={itemClass}
          >
            Work
          </Link>
          <div className={`mx-5 h-px ${dark ? "bg-white/12" : "bg-[#151515]/10"}`} />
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
        </div>
      ) : null}
    </div>
  );
}
