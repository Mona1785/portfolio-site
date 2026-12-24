"use client";

import { useEffect, useRef } from "react";
import { onceInView, prefersReducedMotion } from "./motion-ok";

const DURATION_MS = 1200;

function formatNumber(value: number, decimals: number) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/** Counts from `from` to `to` once, when it scrolls into view. */
export function CountUp({
  from = 0,
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
}: {
  from?: number;
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);

  const finalText = `${prefix}${formatNumber(to, decimals)}${suffix}`;
  const startText = `${prefix}${formatNumber(from, decimals)}${suffix}`;

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return;

    let frame = 0;
    node.textContent = startText;

    const stopWatching = onceInView(
      node,
      () => {
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(Math.max((now - start) / DURATION_MS, 0), 1);
          const eased = 1 - Math.pow(1 - progress, 4);
          const value = from + (to - from) * eased;
          node.textContent = `${prefix}${formatNumber(value, decimals)}${suffix}`;
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    return () => {
      stopWatching();
      cancelAnimationFrame(frame);
      node.textContent = finalText;
    };
  }, [decimals, finalText, from, prefix, startText, suffix, to]);

  return (
    <>
      <span className="sr-only">{finalText}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {finalText}
      </span>
    </>
  );
}
