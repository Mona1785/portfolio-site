"use client";

import Image from "next/image";
import React, { useEffect, useRef } from "react";
import { onceInView, prefersReducedMotion } from "./motion-ok";

type Shot = { src: string; alt: string };

/**
 * Two screenshots stacked in one frame with a divider to drag between them.
 * `--split` is how much of the "before" screen shows, from the left edge.
 */
export function BeforeAfter({
  label,
  before,
  after,
  width,
  height,
}: {
  label: string;
  before: Shot;
  after: Shot;
  /** Size of the "after" screenshot, which sets the shape of the frame. */
  width: number;
  height: number;
}) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const draggingRef = useRef(false);
  const touchedRef = useRef(false);

  const setSplit = (percent: number, glide: boolean) => {
    const frame = frameRef.current;
    if (!frame) return;
    const value = Math.min(100, Math.max(0, percent));
    // A glide that is already running would keep lagging behind the pointer.
    if (!glide) frame.getAnimations().forEach((running) => running.cancel());
    frame.dataset.glide = String(glide);
    frame.style.setProperty("--split", `${value}%`);
    if (inputRef.current) inputRef.current.value = String(Math.round(value));
  };

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || prefersReducedMotion()) return;

    // Open on the old screen, then slide once to show the divider moves.
    setSplit(100, false);
    const stopWatching = onceInView(
      frame,
      () => {
        if (!touchedRef.current) setSplit(50, true);
      },
      { threshold: 0.55 },
    );
    return () => {
      stopWatching();
      setSplit(50, false);
    };
  }, []);

  const moveTo = (event: React.PointerEvent) => {
    const box = event.currentTarget.getBoundingClientRect();
    touchedRef.current = true;
    setSplit(((event.clientX - box.left) / box.width) * 100, false);
  };

  const showOnly = (percent: number) => {
    touchedRef.current = true;
    setSplit(percent, true);
  };

  const sizes = "(max-width: 1152px) 100vw, 1152px";
  const buttonClass =
    "-mx-3 min-h-11 px-3 text-sm font-medium text-[#151515] underline decoration-[#CFCFFF] decoration-2 underline-offset-4 transition-colors hover:decoration-[#151515]";

  return (
    <figure>
      <div
        ref={frameRef}
        className="before-after relative w-full cursor-ew-resize touch-pan-y select-none overflow-clip rounded-lg bg-[#f5f5f5] sm:rounded-2xl"
        style={{ aspectRatio: `${width} / ${height}` }}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          draggingRef.current = true;
          event.currentTarget.setPointerCapture(event.pointerId);
          // A finger may be starting to scroll the page, so wait for it to move.
          if (event.pointerType === "mouse") moveTo(event);
        }}
        onPointerMove={(event) => {
          if (draggingRef.current) moveTo(event);
        }}
        onPointerUp={(event) => {
          if (draggingRef.current && event.pointerType !== "mouse") {
            moveTo(event);
          }
          draggingRef.current = false;
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
      >
        <Image
          src={after.src}
          alt={after.alt}
          fill
          sizes={sizes}
          draggable={false}
          className="object-cover object-top"
        />
        <div className="before-after-old absolute inset-0 bg-[#f5f5f5]">
          <Image
            src={before.src}
            alt={before.alt}
            fill
            sizes={sizes}
            draggable={false}
            className="object-contain object-top"
          />
        </div>
        <input
          ref={inputRef}
          type="range"
          min={0}
          max={100}
          step={5}
          defaultValue={50}
          aria-label={`${label}: how much of the old design to show`}
          className="peer sr-only"
          onChange={(event) => {
            touchedRef.current = true;
            setSplit(Number(event.target.value), false);
          }}
        />
        <div
          aria-hidden="true"
          className="before-after-handle pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-[#151515] outline-offset-4 peer-focus-visible:outline-2 peer-focus-visible:outline-[#1A25C5]"
        >
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#151515] text-white">
            <svg width="20" height="12" viewBox="0 0 20 12" fill="none">
              <path
                d="M6 1 1 6l5 5M14 1l5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </div>
      <figcaption className="mt-2 flex items-center justify-between gap-6">
        <button
          type="button"
          className={buttonClass}
          aria-label={`Show the old ${label}`}
          onClick={() => showOnly(100)}
        >
          Before
        </button>
        <span className="text-center text-xs italic leading-[150%] text-[#5f5f5f]">
          {label}
        </span>
        <button
          type="button"
          className={buttonClass}
          aria-label={`Show the new ${label}`}
          onClick={() => showOnly(0)}
        >
          After
        </button>
      </figcaption>
    </figure>
  );
}
