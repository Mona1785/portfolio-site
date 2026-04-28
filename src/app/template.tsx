"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

function jumpToTopInstant() {
  const html = document.documentElement;
  const body = document.body;
  const prevHtml = html.style.scrollBehavior;
  const prevBody = body.style.scrollBehavior;

  html.style.scrollBehavior = "auto";
  body.style.scrollBehavior = "auto";

  window.scrollTo(0, 0);
  html.scrollTop = 0;
  body.scrollTop = 0;

  requestAnimationFrame(() => {
    window.scrollTo(0, 0);
    html.scrollTop = 0;
    body.scrollTop = 0;
    html.style.scrollBehavior = prevHtml;
    body.style.scrollBehavior = prevBody;
  });
}

/**
 * After each pathname change, force an instant jump to (0,0) so new routes start at
 * the top without animating through `html { scroll-behavior: smooth }`.
 * Carousel links use `scroll={false}` so Next does not trigger a separate smooth scroll.
 */
export default function RootTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  useLayoutEffect(() => {
    jumpToTopInstant();
  }, [pathname]);

  return <>{children}</>;
}
