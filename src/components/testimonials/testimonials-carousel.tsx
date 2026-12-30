"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Reveal } from "@/components/landing/reveal";
import {
  LINKEDIN_RECOMMENDATIONS_URL,
  testimonials,
  type Testimonial,
} from "@/data/testimonials";

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <figure className="card flex h-full flex-col justify-between gap-8 rounded-2xl p-6 sm:p-7">
      <blockquote className="text-base leading-7 text-foreground">
        “{item.quote}”
      </blockquote>
      <figcaption className="flex items-center gap-3">
        <Image
          src={item.photo}
          alt=""
          width={92}
          height={92}
          sizes="44px"
          loading="eager"
          draggable={false}
          className="h-11 w-11 shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0 text-sm leading-5">
          <p className="font-medium text-foreground">{item.name}</p>
          <p className="text-white/65">{item.role}</p>
          <p className="text-white/65">{item.relationship}</p>
        </div>
      </figcaption>
    </figure>
  );
}

/**
 * Moves the loop by some pixels by turning its own clock, so it carries on
 * from there. Returns false when there is no loop (reduced motion).
 */
function shiftLoop(track: HTMLElement, pixels: number) {
  const animation = track.getAnimations()[0];
  const duration = Number(animation?.effect?.getComputedTiming().duration);
  if (!animation || !duration) return false;
  const time =
    Number(animation.currentTime) -
    (pixels / (track.offsetWidth / 2)) * duration;
  animation.currentTime = ((time % duration) + duration) % duration;
  return true;
}

/**
 * Moving row of testimonials. It pauses on hover, while held, and with the
 * button. People can also move it themselves by dragging, swiping, or
 * scrolling sideways. See `.testimonials` in globals.css.
 */
export function TestimonialsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const hold = useRef<{ x: number; time: number; speed: number } | null>(null);
  const glide = useRef(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    // React's own wheel handler can't stop the browser's back swipe.
    const onWheel = (event: WheelEvent) => {
      const sideways = event.shiftKey && !event.deltaX;
      const delta = sideways ? event.deltaY : event.deltaX;
      // Mostly up or down: leave it to the page.
      if (event.ctrlKey || !delta) return;
      if (!sideways && Math.abs(delta) <= Math.abs(event.deltaY)) return;
      cancelAnimationFrame(glide.current);
      // Some mouse wheels count in lines instead of pixels.
      const pixels = event.deltaMode === 1 ? delta * 16 : delta;
      if (shiftLoop(track, -pixels)) event.preventDefault();
    };
    track.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      track.removeEventListener("wheel", onWheel);
      cancelAnimationFrame(glide.current);
    };
  }, []);

  const startHold = (event: PointerEvent<HTMLDivElement>) => {
    cancelAnimationFrame(glide.current);
    hold.current = { x: event.clientX, time: event.timeStamp, speed: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const drag = (event: PointerEvent<HTMLDivElement>) => {
    const last = hold.current;
    if (!last) return;
    const moved = event.clientX - last.x;
    const elapsed = Math.max(1, event.timeStamp - last.time);
    hold.current = {
      x: event.clientX,
      time: event.timeStamp,
      speed: 0.6 * (moved / elapsed) + 0.4 * last.speed,
    };
    shiftLoop(event.currentTarget, moved);
  };

  // After a flick, keep going and slow down, like a normal scroll.
  const release = (event: PointerEvent<HTMLDivElement>) => {
    const last = hold.current;
    hold.current = null;
    const track = trackRef.current;
    if (!last || !track || event.timeStamp - last.time > 80) return;
    let { speed } = last;
    let before = performance.now();
    const step = (now: number) => {
      const elapsed = Math.max(0, now - before);
      before = now;
      speed *= Math.exp(-elapsed / 325);
      if (Math.abs(speed) < 0.02 || !shiftLoop(track, speed * elapsed)) return;
      glide.current = requestAnimationFrame(step);
    };
    glide.current = requestAnimationFrame(step);
  };

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="mt-10 w-full pt-8 md:mt-12 md:pt-10"
    >
      <div className="mx-auto mb-8 flex w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 md:px-10">
        <Reveal>
          <h2
            id="testimonials-heading"
            className="text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
          >
            Testimonials
          </h2>
          <a
            href={LINKEDIN_RECOMMENDATIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex min-h-11 items-center text-base text-[#A5AAFF] transition-colors hover:text-white"
          >
            Read in full on LinkedIn
          </a>
        </Reveal>
        <button
          type="button"
          aria-label={paused ? "Play testimonials" : "Pause testimonials"}
          onClick={() => {
            cancelAnimationFrame(glide.current);
            setPaused(!paused);
          }}
          className="testimonials-pause inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-foreground transition hover:bg-white/20 active:scale-[0.98]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="h-4 w-4 fill-current"
          >
            <path
              d={paused ? "M4 2.5v11l9-5.5z" : "M4 2.5h3v11H4zM9 2.5h3v11H9z"}
            />
          </svg>
        </button>
      </div>

      <div
        data-paused={paused}
        className="testimonials mx-auto max-w-[2800px] overflow-hidden pb-6"
      >
        <div
          ref={trackRef}
          onPointerDown={startHold}
          onPointerMove={drag}
          onPointerUp={release}
          onPointerCancel={() => {
            hold.current = null;
          }}
          className="testimonials-track flex w-max select-none"
        >
          {/* Each card carries its own right margin, so half the track is
              exactly one set and the loop has no jump. */}
          {[false, true].map((copy) => (
            <ul
              key={String(copy)}
              aria-hidden={copy || undefined}
              className={`flex ${copy ? "testimonials-copy" : ""}`}
            >
              {testimonials.map((item) => (
                <li key={item.name} className="mr-4 w-[min(82vw,400px)]">
                  <TestimonialCard item={item} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
