"use client";

import { useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { LiquidGlass } from "@/components/ui/liquid-glass";

/** How long the cursor rests on a name before it opens. Long enough to cross a
    neighbouring name on the way into an open pop-up without switching to it. */
const OPEN_MS = 130;
/** Time to reach the pop-up after leaving the name. */
const CLOSE_MS = 400;
/** Space between the name and its pop-up, and around the window's edge (px). */
const GAP = 14;
const MARGIN = 12;

const clamp = (value: number, max: number) =>
  Math.max(MARGIN, Math.min(value, max - MARGIN));

/** Beside the name where there is room, otherwise below or above it. */
function place(name: HTMLElement, popover: HTMLElement) {
  const box = name.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = popover;
  const screenWidth = document.documentElement.clientWidth;
  const screenHeight = window.innerHeight;

  if (box.right + GAP + width + MARGIN <= screenWidth) {
    popover.style.position = "fixed";
    popover.style.left = `${box.right + GAP}px`;
    popover.style.top = `${clamp(box.top + box.height / 2 - height / 2, screenHeight - height)}px`;
    return;
  }

  const gap = GAP / 2;
  const roomBelow = screenHeight - box.bottom;
  const below = roomBelow >= height + gap + MARGIN || roomBelow >= box.top;
  const top = below ? box.bottom + gap : box.top - gap - height;
  // Absolute, so that it scrolls with the page and stays by its name.
  popover.style.position = "absolute";
  popover.style.left = `${clamp(box.left, screenWidth - width) + window.scrollX}px`;
  popover.style.top = `${clamp(top, screenHeight - height) + window.scrollY}px`;
}

/**
 * An industry's name that opens a glass pop-up: on hover with a mouse, on tap,
 * or with Enter. The browser's popover closes it on Escape, on a click outside,
 * and when another one opens. Its content loads only while it is open.
 */
export function IndustryPopover({
  name,
  children,
}: {
  name: string;
  children: ReactNode;
}) {
  const id = useId();
  const nameRef = useRef<HTMLButtonElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const timer = useRef(0);
  /** Opened by hovering, so it closes when the cursor leaves. */
  const byHover = useRef(false);
  const [open, setOpen] = useState(false);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    const button = nameRef.current;
    const popover = popoverRef.current;
    if (!open || !button || !popover) return;

    // Also runs once at the start, before the pop-up is first painted.
    const observer = new ResizeObserver(() => place(button, popover));
    observer.observe(popover);

    const onScroll = () => {
      const { top, bottom } = button.getBoundingClientRect();
      if (bottom < 0 || top > window.innerHeight) popover.hidePopover();
      else if (popover.style.position === "fixed") place(button, popover);
    };
    const onResize = () => place(button, popover);
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target as Node;
      if (!popover.contains(target) && !button.contains(target)) {
        popover.hidePopover();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [open]);

  const onEnter = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    if (open) return;
    timer.current = window.setTimeout(() => {
      const popover = popoverRef.current;
      if (!popover?.showPopover || popover.matches(":popover-open")) return;
      byHover.current = true;
      popover.showPopover();
    }, OPEN_MS);
  };

  // Heading right means heading for the open pop-up, even across other names.
  const onMove = (event: PointerEvent) => {
    if (!open && event.movementX > Math.abs(event.movementY) / 2) onEnter(event);
  };

  const onLeave = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    if (!byHover.current) return;
    timer.current = window.setTimeout(() => {
      const popover = popoverRef.current;
      if (popover?.matches(":popover-open")) popover.hidePopover();
    }, CLOSE_MS);
  };

  return (
    <>
      <button
        ref={nameRef}
        type="button"
        popoverTarget={id}
        onPointerEnter={onEnter}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onClick={(event) => {
          window.clearTimeout(timer.current);
          // A click on a name that hovering has opened keeps the pop-up open,
          // where the browser would close it.
          if (open && byHover.current) event.preventDefault();
          byHover.current = false;
        }}
        className={`block w-full cursor-pointer rounded-sm text-left underline decoration-dotted decoration-1 underline-offset-4 transition-colors hover:text-white hover:decoration-white/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#888FFF] max-sm:min-h-11 ${open ? "text-white decoration-white/70" : "decoration-white/30"}`}
      >
        {name}
      </button>
      <div
        ref={popoverRef}
        id={id}
        popover="auto"
        role="group"
        aria-label={name}
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        onToggle={(event) => {
          if (event.newState === "closed") byHover.current = false;
        }}
        onBeforeToggle={(event) => setOpen(event.newState === "open")}
        className="industry-popover"
      >
        {open ? (
          <div className="relative isolate rounded-[1.25rem] text-white">
            <LiquidGlass radius={20} blur={14} />
            <div className="industry-popover-content">{children}</div>
          </div>
        ) : null}
      </div>
    </>
  );
}
