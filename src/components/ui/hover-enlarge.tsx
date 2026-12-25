"use client";

import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { prefersReducedMotion } from "@/components/case-study/motion-ok";

/** How long the cursor has to rest on the thumbnail before it opens. */
const REST_MS = 300;
/** Moving further than this counts as passing over, and restarts the wait. */
const REST_PX = 24;
/** The cursor can overshoot the enlarged edge by this much before it closes. */
const SLACK_PX = 16;
/** Scrolling this far closes it. */
const SCROLL_PX = 24;

type Box = { left: number; top: number; width: number; height: number };
type Point = { x: number; y: number };
/** "ready" loads the enlarged content while the cursor rests. */
type Phase = "idle" | "ready" | "open" | "closing";

const EnlargedOpen = createContext(false);

/** For enlarged content: true from opening until it starts to close. */
export function useEnlargedOpen() {
  return useContext(EnlargedOpen);
}

function isInside({ x, y }: Point, box: Box, slack = 0) {
  return (
    x >= box.left - slack &&
    x <= box.left + box.width + slack &&
    y >= box.top - slack &&
    y <= box.top + box.height + slack
  );
}

function around(a: Box, b: Box): Box {
  const left = Math.min(a.left, b.left);
  const top = Math.min(a.top, b.top);
  return {
    left,
    top,
    width: Math.max(a.left + a.width, b.left + b.width) - left,
    height: Math.max(a.top + a.height, b.top + b.height) - top,
  };
}

/** The largest box of this shape that leaves a small margin on every side. */
function enlargedBox(ratio: number): Box {
  const screenWidth = document.documentElement.clientWidth;
  const screenHeight = window.innerHeight;
  const width = Math.min(screenWidth * 0.94, screenHeight * 0.92 * ratio);
  const height = width / ratio;
  return {
    left: (screenWidth - width) / 2,
    top: (screenHeight - height) / 2,
    width,
    height,
  };
}

/** Lays the enlarged box over the thumbnail, cropped to the same shape. */
function overThumbnail(thumb: Box, box: Box, radius: number): Keyframe {
  const scale = Math.max(thumb.width / box.width, thumb.height / box.height);
  const x = thumb.left + thumb.width / 2 - (box.left + box.width / 2);
  const y = thumb.top + thumb.height / 2 - (box.top + box.height / 2);
  const cropX = (box.width - thumb.width / scale) / 2;
  const cropY = (box.height - thumb.height / scale) / 2;
  return {
    transform: `translate(${x}px, ${y}px) scale(${scale})`,
    clipPath: `inset(${cropY}px ${cropX}px round ${radius / scale}px)`,
  };
}

type Props = {
  /** Names the content for screen readers, such as "SudoStudy video". */
  label: string;
  /** Width divided by height of the enlarged panel. */
  ratio: number;
  /** Fills the enlarged panel. Loaded only once the cursor rests on the thumbnail. */
  enlarged: ReactNode;
  /**
   * Where a click on the thumbnail or the enlarged panel goes. Without it, a
   * click or tap on the thumbnail opens the panel, and one on the panel closes it.
   */
  href?: string;
  /** Passed to that link. False skips Next's own scroll to the top. */
  scroll?: boolean;
  /** Classes for the thumbnail. */
  className?: string;
  /** Classes for the enlarged panel, such as its background and padding. */
  panelClassName?: string;
  /** The thumbnail. Controls inside it need `data-no-enlarge`. */
  children: ReactNode;
};

/**
 * Grows a thumbnail to almost full screen while a mouse rests on it. It closes
 * when the cursor leaves, on Escape, on scroll, or with the close button.
 * Touch never triggers the hover. Keyboards and screen readers get a button.
 */
export function HoverEnlarge({
  label,
  ratio,
  enlarged,
  href,
  scroll = true,
  className = "",
  panelClassName = "bg-[#111114]",
  children,
}: Props) {
  const thumbRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const dimRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const closerRef = useRef<HTMLButtonElement>(null);

  const [phase, setPhase] = useState<Phase>("idle");
  const [box, setBox] = useState<Box | null>(null);

  const timer = useRef(0);
  const restPoint = useRef<Point | null>(null);
  const cursor = useRef<Point>({ x: -1, y: -1 });
  const byHover = useRef(false);
  const openedAt = useRef(0);
  const closeStyle = useRef<"shrink" | "fade">("shrink");
  /** After closing under the cursor, stay closed until the cursor moves away. */
  const blocked = useRef(false);

  const stopWaiting = useCallback(() => {
    window.clearTimeout(timer.current);
    restPoint.current = null;
    setPhase((now) => (now === "ready" ? "idle" : now));
  }, []);

  const open = useCallback(
    (hovering: boolean) => {
      window.clearTimeout(timer.current);
      restPoint.current = null;
      // Browsers without the popover API keep the plain thumbnail.
      if (!layerRef.current?.showPopover) return;
      byHover.current = hovering;
      openedAt.current = performance.now();
      closeStyle.current = "shrink";
      setBox(enlargedBox(ratio));
      setPhase("open");
    },
    [ratio],
  );

  const close = useCallback((style: "shrink" | "fade" = "shrink") => {
    closeStyle.current = style;
    const isOnThumb = (point: Point) => {
      const thumb = thumbRef.current?.getBoundingClientRect();
      return Boolean(thumb && isInside(point, thumb));
    };
    blocked.current = isOnThumb(cursor.current);
    if (blocked.current) {
      // On the document, because a fast cursor can skip the thumbnail's own
      // leave event.
      const onMove = (event: globalThis.PointerEvent) => {
        const point = { x: event.clientX, y: event.clientY };
        if (isOnThumb(point)) return;
        cursor.current = point;
        blocked.current = false;
        document.removeEventListener("pointermove", onMove);
      };
      document.addEventListener("pointermove", onMove);
    }
    setPhase((now) => (now === "open" ? "closing" : now));
  }, []);

  // Grow and shrink.
  useLayoutEffect(() => {
    const layer = layerRef.current;
    const dim = dimRef.current;
    const panel = panelRef.current;
    const thumb = thumbRef.current;
    if (!layer || !dim || !panel || !thumb || !box) return;
    const still = prefersReducedMotion();
    const small = () =>
      overThumbnail(
        thumb.getBoundingClientRect(),
        box,
        parseFloat(getComputedStyle(thumb).borderTopLeftRadius) || 0,
      );

    if (phase === "open") {
      layer.showPopover();
      if (!byHover.current) closerRef.current?.focus({ preventScroll: true });
      const full = {
        transform: "none",
        clipPath: "inset(0px 0px round 16px)",
      };
      dim.animate({ opacity: [0, 1] }, { duration: 250, fill: "both" });
      panel.animate(still ? { opacity: [0, 1] } : [small(), full], {
        duration: still ? 150 : 420,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "both",
      });
      return;
    }

    if (phase === "closing") {
      const from = getComputedStyle(panel);
      const timing: KeyframeAnimationOptions = {
        duration: 220,
        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
        fill: "both",
      };
      if (layer.contains(document.activeElement)) {
        openerRef.current?.focus({ preventScroll: true });
      }
      dim.animate({ opacity: [getComputedStyle(dim).opacity, "0"] }, timing);
      const fade = still || closeStyle.current === "fade";
      const animation = panel.animate(
        fade
          ? { opacity: [from.opacity, "0"] }
          : [{ transform: from.transform, clipPath: from.clipPath }, small()],
        timing,
      );
      const finish = window.setTimeout(() => setPhase("idle"), 220);
      return () => {
        window.clearTimeout(finish);
        animation.cancel();
      };
    }

    if (layer.matches(":popover-open")) layer.hidePopover();
    for (const node of [dim, panel]) {
      node.getAnimations().forEach((animation) => animation.cancel());
    }
  }, [phase, box]);

  // Everything that closes it.
  useEffect(() => {
    if (phase !== "open" || !box) return;
    const layer = layerRef.current;
    const thumb = thumbRef.current?.getBoundingClientRect();
    const startY = window.scrollY;
    // The thumbnail can stick out past the panel, so the way in is allowed.
    let allowed = thumb ? around(thumb, box) : box;

    const onMove = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      cursor.current = { x: event.clientX, y: event.clientY };
      if (!byHover.current) return;
      if (isInside(cursor.current, box)) allowed = box;
      if (!isInside(cursor.current, allowed, SLACK_PX)) close();
    };
    const onLeaveWindow = () => {
      cursor.current = { x: -1, y: -1 };
      if (byHover.current) close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      close();
    };
    const onFocus = (event: FocusEvent) => {
      if (!layer?.contains(event.target as Node)) close();
    };
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > SCROLL_PX) close("fade");
    };
    // A carousel under the panel can't scroll until it closes, so watch the
    // wheel itself for sideways scrolling.
    let sideways = 0;
    const onWheel = (event: WheelEvent) => {
      sideways += event.shiftKey ? event.deltaY || event.deltaX : event.deltaX;
      if (Math.abs(sideways) > SCROLL_PX) close("fade");
    };
    const onResize = () => close("fade");

    const root = document.documentElement;
    document.addEventListener("pointermove", onMove);
    root.addEventListener("mouseleave", onLeaveWindow);
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocus);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("pointermove", onMove);
      root.removeEventListener("mouseleave", onLeaveWindow);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocus);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onResize);
    };
  }, [phase, box, close]);

  // A thumbnail moving under the cursor, with the page or in a carousel, isn't
  // being rested on.
  useEffect(() => {
    if (phase !== "ready") return;
    const onScroll = (event: Event) => {
      if ((event.target as Node).contains(thumbRef.current)) stopWaiting();
    };
    const options = { passive: true, capture: true };
    document.addEventListener("scroll", onScroll, options);
    // Turning the wheel means scrolling, even before anything has moved.
    document.addEventListener("wheel", stopWaiting, options);
    return () => {
      document.removeEventListener("scroll", onScroll, options);
      document.removeEventListener("wheel", stopWaiting, options);
    };
  }, [phase, stopWaiting]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onThumbMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.buttons) return;
    const point = { x: event.clientX, y: event.clientY };
    const moved =
      point.x !== cursor.current.x || point.y !== cursor.current.y;
    cursor.current = point;
    if (blocked.current || phase === "open" || phase === "closing") return;
    if ((event.target as Element).closest("[data-no-enlarge]")) {
      stopWaiting();
      return;
    }
    // Browsers also report a move when the page scrolls under the cursor.
    if (!moved) return;
    const rest = restPoint.current;
    if (rest && Math.hypot(point.x - rest.x, point.y - rest.y) < REST_PX) {
      return;
    }
    restPoint.current = point;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => open(true), REST_MS);
    setPhase("ready");
  };

  const onThumbLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (phase === "open") return;
    cursor.current = { x: event.clientX, y: event.clientY };
    stopWaiting();
  };

  const onLayerClick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as Element;
    if (target.closest("a, button")) return;
    // The first click often lands just as it opens, and was meant for the thumbnail.
    const early = performance.now() - openedAt.current < 500;
    const thumb = thumbRef.current?.getBoundingClientRect();
    const onThumb =
      thumb && isInside({ x: event.clientX, y: event.clientY }, thumb);
    if (early && onThumb) linkRef.current?.click();
    else close();
  };

  const mounted = phase !== "idle";
  const isOpen = phase === "open";

  return (
    <>
      <div
        ref={thumbRef}
        onPointerMove={onThumbMove}
        onPointerLeave={onThumbLeave}
        onPointerDown={stopWaiting}
        className={`relative ${className}`}
      >
        {children}
        {href ? (
          // The card's own link is the one keyboards and screen readers use.
          // This sits just above it, so the mouse can reach the thumbnail.
          <Link
            href={href}
            scroll={scroll}
            aria-hidden="true"
            tabIndex={-1}
            draggable={false}
            className="absolute inset-0 z-[15]"
          />
        ) : null}
        <button
          ref={openerRef}
          type="button"
          aria-label={`Enlarge ${label}`}
          aria-haspopup="dialog"
          onClick={(event) => {
            // A keyboard click has no pointer behind it, and `detail` is 0.
            const mouse =
              event.detail > 0 &&
              window.matchMedia("(hover: hover) and (pointer: fine)").matches;
            open(mouse);
          }}
          className={
            href
              ? "pointer-events-none absolute top-1.5 left-1.5 z-20 h-11 rounded-full bg-[#151515]/90 px-4 text-sm font-medium text-white opacity-0 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#888FFF]"
              : "absolute inset-0 z-10 cursor-zoom-in rounded-[inherit] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#888FFF]"
          }
        >
          {href ? "Enlarge" : null}
        </button>
      </div>

      {/* In the browser's top layer, so no card can clip or cover it. */}
      <div
        ref={layerRef}
        popover="manual"
        role="dialog"
        aria-label={label}
        onClick={onLayerClick}
        className={`fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-hidden overscroll-x-contain border-0 bg-transparent p-0 text-white ${isOpen ? "" : "pointer-events-none"}`}
      >
        <div ref={dimRef} className="absolute inset-0 bg-[#08080a]/85" />
        <div
          ref={panelRef}
          style={box ?? undefined}
          className={`absolute overflow-hidden rounded-2xl ${panelClassName}`}
        >
          {mounted ? (
            <EnlargedOpen value={isOpen}>{enlarged}</EnlargedOpen>
          ) : null}
          {href && mounted ? (
            <Link
              ref={linkRef}
              href={href}
              scroll={scroll}
              aria-hidden="true"
              tabIndex={-1}
              draggable={false}
              className="absolute inset-0 z-10"
            />
          ) : null}
          <button
            ref={closerRef}
            type="button"
            aria-label={`Close ${label}`}
            onClick={() => close()}
            className="group/close absolute top-2 right-2 z-20 grid h-11 w-11 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#888FFF]"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#151515]/70 text-white transition-colors group-hover/close:bg-[#151515]">
              <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                <path
                  d="M2 2l8 8M10 2l-8 8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
