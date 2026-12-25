"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { Reveal } from "@/components/landing/reveal";
import {
  LINKEDIN_RECOMMENDATIONS_URL,
  testimonials,
  type Testimonial,
} from "@/data/testimonials";

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <figure className="glass-card flex h-full flex-col justify-between gap-8 rounded-2xl p-6 sm:p-7">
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
 * Moving row of testimonials. It pauses on hover, while held, and with the
 * button, and can be dragged or swiped. See `.testimonials` in globals.css.
 */
export function TestimonialsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const lastX = useRef<number | null>(null);
  const [paused, setPaused] = useState(false);

  // Dragging moves the loop's own clock, so letting go carries on from there.
  const drag = (event: PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (lastX.current === null || !track) return;
    const moved = event.clientX - lastX.current;
    lastX.current = event.clientX;

    const animation = track.getAnimations()[0];
    const duration = Number(animation?.effect?.getComputedTiming().duration);
    if (!animation || !duration) return;
    const shift = (moved / (track.offsetWidth / 2)) * duration;
    const time = Number(animation.currentTime) - shift;
    animation.currentTime = ((time % duration) + duration) % duration;
  };

  const endDrag = () => {
    lastX.current = null;
  };

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="mt-10 w-full pt-8 md:mt-12 md:pt-10"
    >
      <div className="mx-auto mb-8 flex w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 md:px-10">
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
            className="mt-2 inline-block text-base text-[#A5AAFF] transition-colors hover:text-white"
          >
            Read in full on LinkedIn
          </a>
        </Reveal>
        <button
          type="button"
          aria-label={paused ? "Play testimonials" : "Pause testimonials"}
          onClick={() => setPaused(!paused)}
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
          onPointerDown={(event) => {
            lastX.current = event.clientX;
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={drag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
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
