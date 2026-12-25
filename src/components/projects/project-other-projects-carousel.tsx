"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  OtherProjectStyleCard,
  type OtherProjectStyleCardProps,
} from "@/components/landing/other-project-style-card";
import { Reveal } from "@/components/landing/reveal";
import { TestimonialsCarousel } from "@/components/testimonials/testimonials-carousel";
import { MaskedChevron } from "@/components/ui/masked-chevron";

type Props = {
  items: OtherProjectStyleCardProps[];
};

const GAP_PX = 16;

function scrollStepPx(el: HTMLDivElement): number {
  const li = el.querySelector("li");
  if (!li) return 316;
  return li.getBoundingClientRect().width + GAP_PX;
}

/** The end of every case study: testimonials, then the other projects. */
export function ProjectOtherProjectsCarousel({ items }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);
  const [isScrollable, setIsScrollable] = useState(false);

  const updateArrows = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const max = Math.max(0, scrollWidth - clientWidth);
    const eps = 2;
    const scrollable = scrollWidth > clientWidth + eps;
    const nextLeft = scrollable && scrollLeft > eps;
    const nextRight = scrollable && scrollLeft < max - eps;

    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      setIsScrollable(scrollable);
      setCanLeft(nextLeft);
      setCanRight(nextRight);
    });
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    updateArrows();
    el.addEventListener("scroll", updateArrows, { passive: true });

    const ro = new ResizeObserver(() => updateArrows());
    ro.observe(el);

    window.addEventListener("resize", updateArrows);

    return () => {
      if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      el.removeEventListener("scroll", updateArrows);
      ro.disconnect();
      window.removeEventListener("resize", updateArrows);
    };
  }, [updateArrows, items.length]);

  const scrollNext = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const step = scrollStepPx(el);
    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    const target = Math.min(el.scrollLeft + step, max);
    el.scrollTo({ left: target, behavior: "smooth" });
  }, []);

  const scrollPrev = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: -scrollStepPx(el), behavior: "smooth" });
  }, []);

  const arrowBtnClass =
    "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-transparent text-foreground transition hover:bg-white/10 active:scale-[0.98]";

  return (
    <>
      <TestimonialsCarousel />
      <section className="mt-10 w-full max-w-[100vw] pt-8 md:mt-12 md:pt-10">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 md:px-10">
          <div className="mb-8 flex items-center justify-between gap-4">
            <Reveal immediate>
              <h2 className="text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
                Explore more
              </h2>
            </Reveal>
            {isScrollable ? (
              <div className="flex shrink-0 items-center justify-end gap-2">
                {canLeft ? (
                  <button
                    type="button"
                    className={arrowBtnClass}
                    aria-label="Scroll to previous projects"
                    onClick={scrollPrev}
                  >
                    <MaskedChevron
                      direction="left"
                      className="inline-block h-4 w-4 bg-foreground"
                    />
                  </button>
                ) : (
                  <span
                    className="inline-block h-10 w-10 shrink-0"
                    aria-hidden
                  />
                )}
                {canRight ? (
                  <button
                    type="button"
                    className={arrowBtnClass}
                    aria-label="Scroll to next projects"
                    onClick={scrollNext}
                  >
                    <MaskedChevron
                      direction="right"
                      className="inline-block h-4 w-4 bg-foreground"
                    />
                  </button>
                ) : (
                  <span
                    className="inline-block h-10 w-10 shrink-0"
                    aria-hidden
                  />
                )}
              </div>
            ) : null}
          </div>

          <div
            ref={scrollRef}
            className="snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden w-[calc(100%+1.25rem)] sm:w-[calc(100%+2rem)] md:w-[calc(100%+2.5rem)] min-[72rem]:w-[calc(100vw-(100vw-72rem)/2-2.5rem)]"
          >
            <ul className="flex flex-nowrap items-stretch gap-4 pb-4">
              {items.map((item, index) => (
                <li
                  key={`${item.href}-${item.title}`}
                  className="flex min-h-0 w-[min(78vw,300px)] shrink-0 snap-start flex-col overflow-hidden"
                >
                  <Reveal
                    delay={60 + index * 40}
                    className="flex min-h-0 flex-1 flex-col"
                  >
                      <OtherProjectStyleCard {...item} scroll={false} />
                  </Reveal>
                </li>
              ))}
              <li className="w-5 shrink-0" aria-hidden />
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
