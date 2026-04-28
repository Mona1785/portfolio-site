"use client";

import React, { useEffect, useRef, useState } from "react";

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: React.ElementType;
  immediate?: boolean;
  disabled?: boolean;
};

export function Reveal({
  children,
  delay = 0,
  className = "",
  as,
  immediate = false,
  disabled = false,
}: RevealProps) {
  const Tag = (as ?? "div") as React.ElementType;
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(disabled);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let cancelled = false;
    const safeShow = () => {
      if (!cancelled) setVisible(true);
    };

    if (typeof window !== "undefined") {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (prefersReducedMotion) {
        queueMicrotask(safeShow);
        return () => {
          cancelled = true;
        };
      }
    }

    if (immediate) {
      const frame = requestAnimationFrame(safeShow);
      return () => {
        cancelled = true;
        cancelAnimationFrame(frame);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.unobserve(entry.target);
            queueMicrotask(safeShow);
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -80px 0px" },
    );

    observer.observe(node);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [immediate, disabled]);

  const style: React.CSSProperties = {
    opacity: disabled ? 1 : visible ? 1 : 0,
    transform: disabled
      ? "translate3d(0, 0, 0)"
      : visible
        ? "translate3d(0, 0, 0)"
        : "translate3d(0, 60px, 0)",
    transitionProperty: disabled ? undefined : "opacity, transform",
    transitionDuration: disabled ? undefined : "900ms, 900ms",
    transitionTimingFunction: disabled
      ? undefined
      : "cubic-bezier(0.215, 0.61, 0.355, 1), cubic-bezier(0.215, 0.61, 0.355, 1)",
    transitionDelay: disabled ? undefined : `${delay}ms, ${delay}ms`,
    willChange: disabled ? undefined : "opacity, transform",
  };

  return (
    <Tag ref={ref} className={className} style={style} data-reveal="true">
      {children}
    </Tag>
  );
}
