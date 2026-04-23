"use client";

import { useEffect, useState } from "react";

const PHRASES = [
  "a novice runner 👟",
  "a matcha latte enthusiast 🍵",
  "sometimes a violinst 🎻",
];
const TYPE_SPEED_MS = 95;
const DELETE_SPEED_MS = 55;
const HOLD_AFTER_COMPLETE_MS = 1500;

export function AnimatedPhrases() {
  const [index, setIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentPhrase = PHRASES[index];
  const graphemes =
    typeof Intl !== "undefined" && "Segmenter" in Intl
      ? [...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(currentPhrase)].map(
          (segment) => segment.segment,
        )
      : Array.from(currentPhrase);
  const displayText = graphemes.slice(0, charCount).join("");

  useEffect(() => {
    let delay = isDeleting ? DELETE_SPEED_MS : TYPE_SPEED_MS;

    if (!isDeleting && charCount === graphemes.length) {
      // Keep a consistent pause after each full phrase+emoji.
      delay = HOLD_AFTER_COMPLETE_MS;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && charCount === graphemes.length) {
        setIsDeleting(true);
        return;
      }

      if (!isDeleting) {
        const nextCount = Math.min(charCount + 1, graphemes.length);
        setCharCount(nextCount);
      } else {
        const nextCount = Math.max(charCount - 1, 0);
        setCharCount(nextCount);
        if (nextCount === 0) {
          setIsDeleting(false);
          setIndex((prev) => (prev + 1) % PHRASES.length);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charCount, graphemes.length, index, isDeleting]);

  return (
    <span className="inline-flex items-baseline align-baseline">
      <span
        className="inline-block min-w-[24ch] md:min-w-[30ch]"
        aria-live="polite"
        aria-label={PHRASES[index]}
      >
        <span className="inline-flex items-end">
          {displayText}
          <span
            className="ml-1 mb-[0.14em] inline-block h-[2px] w-[0.58em] animate-blink bg-[#151515]"
            aria-hidden="true"
          />
        </span>
      </span>
    </span>
  );
}
