"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { prefersReducedMotion } from "@/components/case-study/motion-ok";

/**
 * A silent loop that covers a card's still image. It downloads and plays only
 * while the card is on screen, and stays hidden until its first frame shows.
 * With reduced motion on, the still image stays until the visitor presses play.
 */
export function CardVideo({
  src,
  name,
  outline = true,
  videoRef,
}: {
  src: string;
  name: string;
  /** A thin edge for clips that sit straight on the page, not in a bordered card. */
  outline?: boolean;
  /** For a parent that enlarges the clip. `data-stopped` on it says if the visitor paused it. */
  videoRef?: RefObject<HTMLVideoElement | null>;
}) {
  const ownRef = useRef<HTMLVideoElement>(null);
  const ref = videoRef ?? ownRef;
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (prefersReducedMotion()) video.dataset.stopped = "true";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (video.dataset.stopped !== "true") video.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [ref]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    video.dataset.stopped = String(!video.paused);
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <>
      <video
        ref={ref}
        src={src}
        loop
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => {
          setStarted(true);
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-300 ease-out group-hover:scale-105 ${started ? "opacity-100" : "opacity-0"}`}
      />
      {/* The clip has white scenes, so this keeps the card's edge visible. */}
      {outline ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl shadow-[inset_0_0_0_1px_rgba(21,21,21,0.1)]"
        />
      ) : null}
      {/* Sits above the link that covers the whole card. With a mouse, it shows
          on hover or keyboard focus while the clip plays. */}
      <button
        type="button"
        data-no-enlarge
        onClick={toggle}
        aria-label={`${playing ? "Pause" : "Play"} ${name} video`}
        className={`absolute top-1.5 right-1.5 z-20 grid h-11 w-11 cursor-pointer place-items-center rounded-full transition-opacity duration-200 ${playing ? "[@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:focus-visible:opacity-100" : ""}`}
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-[#151515]/65 text-white transition-colors hover:bg-[#151515]">
          <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden="true">
            {playing ? (
              <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" />
            ) : (
              <path d="M3 1.2v9.6L10.5 6z" />
            )}
          </svg>
        </span>
      </button>
    </>
  );
}
