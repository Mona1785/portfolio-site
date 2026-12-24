"use client";

import { useEffect, useRef, useState } from "react";
import imageLoader from "@/lib/image-loader";
import { prefersReducedMotion } from "./motion-ok";

/**
 * A silent looping clip that downloads and plays only while it is on screen.
 * With reduced motion on, it stays on the poster until the visitor plays it.
 */
export function InViewVideo({
  src,
  poster,
  label,
  width,
  height,
}: {
  src: string;
  poster: string;
  label: string;
  width: number;
  height: number;
}) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const stoppedByVisitor = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (prefersReducedMotion()) stoppedByVisitor.current = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (!stoppedByVisitor.current) video.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    stoppedByVisitor.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div>
      <video
        ref={ref}
        src={src}
        poster={imageLoader({ src: poster, width: 1200 })}
        width={width}
        height={height}
        aria-label={label}
        loop
        muted
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="h-auto w-full rounded-lg bg-[#e5e5e3] sm:rounded-2xl"
        style={{
          aspectRatio: `${width} / ${height}`,
          border: "0.5px solid #c5deea",
          boxShadow: "2px 0 17px -3px rgba(0, 0, 0, 0.14)",
        }}
      />
      <div className="mt-2 flex items-center justify-between gap-6">
        <span className="text-xs italic leading-[150%] text-[#5f5f5f]">
          {label}
        </span>
        <button
          type="button"
          onClick={toggle}
          className="-mx-3 min-h-11 shrink-0 px-3 text-sm font-medium text-[#151515] underline decoration-[#CFCFFF] decoration-2 underline-offset-4 transition-colors hover:decoration-[#151515]"
        >
          {playing ? "Pause video" : "Play video"}
        </button>
      </div>
    </div>
  );
}
