"use client";

import { useEffect } from "react";

export function SmoothScroll() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const anchor = (event.target as HTMLElement | null)?.closest(
        "a[href^='#'], a[href^='/#']",
      ) as HTMLAnchorElement | null;

      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const hash = href.startsWith("/#") ? href.slice(1) : href;
      if (!hash.startsWith("#")) return;

      const isRootHashLink = href.startsWith("/#");
      const isHomePage = window.location.pathname === "/";
      if (isRootHashLink && !isHomePage) return;

      const target = document.querySelector(hash);
      if (!target) return;

      event.preventDefault();

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });

      if (history.replaceState) {
        history.replaceState(null, "", hash);
      }
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
