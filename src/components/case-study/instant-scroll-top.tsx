"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

export function InstantScrollTop() {
  const searchParams = useSearchParams();
  const from = searchParams.get("from");

  useEffect(() => {
    if (from !== "other-case-studies") return;

    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;

    // Force an instant jump to top for cross-case-study navigation.
    root.style.scrollBehavior = "auto";
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });

    const frame = requestAnimationFrame(() => {
      root.style.scrollBehavior = previousBehavior;
    });

    return () => cancelAnimationFrame(frame);
  }, [from]);

  return null;
}
