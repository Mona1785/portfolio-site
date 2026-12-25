import Image from "next/image";
import type { CSSProperties } from "react";
import { PlayInView } from "./play-in-view";

/** The results screen, and where its five bars sit on it. */
const SCREEN = { width: 283, height: 608 };
const BAR = { left: 37.87, width: 206.45, height: 2.97 };

const bars = [
  { y: 230.1, value: 94 },
  { y: 266.5, value: 86.5 },
  { y: 303, value: 95.6 },
  { y: 339.3, value: 92.1 },
  { y: 375.8, value: 97.5 },
];

const percent = (part: number, whole: number) => `${(part / whole) * 100}%`;

/** The quiz results screen, with bars that fill one after another. */
export function QuizResults({ alt }: { alt: string }) {
  return (
    <PlayInView threshold={0.5}>
      <div
        role="img"
        aria-label={alt}
        className="relative w-full"
        style={{ aspectRatio: `${SCREEN.width} / ${SCREEN.height}` }}
      >
        <Image
          src="/case-studies/Parentify/quiz-results-base.svg"
          alt=""
          width={283}
          height={608}
          unoptimized
          className="absolute inset-0 h-full w-full"
        />
        {bars.map((bar, index) => (
          <div
            key={bar.y}
            className="absolute overflow-hidden rounded-full"
            style={{
              left: percent(BAR.left, SCREEN.width),
              width: percent(BAR.width * (bar.value / 100), SCREEN.width),
              top: percent(bar.y - BAR.height / 2, SCREEN.height),
              height: percent(BAR.height, SCREEN.height),
            }}
          >
            <div
              className="result-bar h-full w-full rounded-full bg-[#005DF2]"
              style={{ "--order": index } as CSSProperties}
            />
          </div>
        ))}
      </div>
    </PlayInView>
  );
}
