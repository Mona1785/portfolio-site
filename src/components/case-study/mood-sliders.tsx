"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { PlayInView } from "./play-in-view";

/** The mood tracker screen, and where its sliders sit on it. */
const SCREEN = { width: 269, height: 578 };
const TRACK = { left: 38.03, width: 193.6 };

const moods = [
  { name: "calm", label: "Calm", y: 398.4, value: 28 },
  { name: "overwhelmed", label: "Overwhelmed", y: 427.3, value: 85 },
  { name: "sad", label: "Sad", y: 457, value: 85 },
  { name: "surprised", label: "Surprised", y: 487.4, value: 28 },
  { name: "angry", label: "Angry", y: 517.1, value: 15 },
  { name: "uneasy", label: "Uneasy", y: 546.7, value: 15 },
];

const percent = (part: number, whole: number) => `${(part / whole) * 100}%`;

/**
 * The mood check-in from the prototype with sliders that work. They slide to
 * the values in the design when the screen scrolls into view.
 */
export function MoodSliders({ alt }: { alt: string }) {
  return (
    <PlayInView threshold={0.6}>
      <div
        role="group"
        aria-label={alt}
        className="mood-screen relative w-full"
        style={{ aspectRatio: `${SCREEN.width} / ${SCREEN.height}` }}
      >
        <Image
          src="/case-studies/Parentify/mood-tracker-base.svg"
          alt=""
          width={269}
          height={578}
          unoptimized
          className="absolute inset-0 h-full w-full"
        />
        {moods.map((mood, index) => (
          <div
            key={mood.name}
            className="mood-row"
            style={
              {
                "--order": index,
                "--mood": `${mood.value}%`,
                left: percent(TRACK.left, SCREEN.width),
                width: percent(TRACK.width, SCREEN.width),
                top: percent(mood.y, SCREEN.height),
              } as CSSProperties
            }
          >
            <div className="mood-track">
              <div className="mood-fill" />
            </div>
            <div className="mood-thumb">
              <Image
                src={`/case-studies/Parentify/mood-${mood.name}.svg`}
                alt=""
                width={20}
                height={20}
                unoptimized
              />
            </div>
            <input
              type="range"
              min={0}
              max={100}
              defaultValue={mood.value}
              aria-label={mood.label}
              className="mood-input"
              onChange={(event) => {
                const row = event.currentTarget.parentElement;
                if (!row) return;
                row.dataset.moved = "true";
                row.style.setProperty("--mood", `${event.target.value}%`);
              }}
            />
          </div>
        ))}
      </div>
      <p className="mt-4 text-center text-xs italic leading-[150%] text-[#5f5f5f]">
        Drag the faces to try it.
      </p>
    </PlayInView>
  );
}
