"use client";

import React, { useEffect, useRef } from "react";
import { onceInView, prefersReducedMotion } from "./motion-ok";

/**
 * Marks its content `data-played="false"` until it scrolls into view, then
 * "true". The motion itself is in globals.css. Without scripts, or with reduced
 * motion on, the attribute is never set and the finished state shows.
 */
export function PlayInView({
  children,
  className = "",
  threshold = 0.3,
}: {
  children: React.ReactNode;
  className?: string;
  threshold?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return;

    node.dataset.played = "false";
    const stopWatching = onceInView(
      node,
      () => {
        node.dataset.played = "true";
      },
      { threshold },
    );
    return () => {
      stopWatching();
      delete node.dataset.played;
    };
  }, [threshold]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
