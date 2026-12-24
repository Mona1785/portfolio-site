"use client";

import React, { useEffect, useRef } from "react";
import { onceInView, prefersReducedMotion } from "./motion-ok";

/** Lines of large text that darken one by one as the reader reaches them. */
export function LitLines({
  lines,
  className = "",
}: {
  lines: React.ReactNode[];
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;

    const cleanups = Array.from(root.children, (line) => {
      line.setAttribute("data-lit", "false");
      return onceInView(line, () => line.setAttribute("data-lit", "true"), {
        rootMargin: "0px 0px -30% 0px",
      });
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup());
      for (const line of root.children) line.removeAttribute("data-lit");
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {lines.map((line, index) => (
        <p key={index} className="lit-line">
          {line}
        </p>
      ))}
    </div>
  );
}
