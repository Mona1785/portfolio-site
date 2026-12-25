"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { onceInView, prefersReducedMotion } from "./motion-ok";

/** The picture holds four phones: nothing picked, then each answer picked. */
const SHEET = { width: 1185, height: 608 };
const PHONE = {
  width: 282.54,
  height: 608,
  offsets: [0, 300.82, 601.64, 902.46],
};

const answers = [
  {
    label: "Scold the child",
    outcome:
      "Child may suppress feelings to avoid trouble, then escalate or shut down faster in similar situations later.",
  },
  {
    label: "Validate child’s feelings",
    outcome:
      "The child will feel seen (“It’s loud here. I’m upset.”), nervous system settles faster, and once calm they can problem-solve with you.",
  },
  {
    label: "Abandon meal and go home",
    outcome:
      "This will teach the child to abandon difficult situations and never face uncomfortable emotions.",
  },
];

/** Top and bottom of each answer on each of the four phones. */
const answerEdges = [
  [
    [245, 278],
    [290, 322],
    [335, 367],
  ],
  [
    [245, 328],
    [341, 373],
    [385, 418],
  ],
  [
    [245, 277],
    [289, 387],
    [399, 431],
  ],
  [
    [245, 278],
    [290, 322],
    [335, 419],
  ],
];

/** The quiz from the prototype, working: pick an answer to see its outcome. */
export function QuizDemo({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const touchedRef = useRef(false);
  // 0 is the unanswered screen, 1 to 3 are the answers.
  const [screen, setScreen] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    // Open one answer by itself, to show that they respond.
    const stopWatching = onceInView(
      node,
      () => {
        timer = setTimeout(() => {
          if (!touchedRef.current) setScreen(1);
        }, 900);
      },
      { threshold: 0.6 },
    );
    return () => {
      stopWatching();
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="mx-auto w-full max-w-[21rem]">
      <div
        ref={ref}
        role="group"
        aria-label={alt}
        className="relative w-full overflow-hidden"
        style={{ aspectRatio: `${PHONE.width} / ${PHONE.height}` }}
      >
        {PHONE.offsets.map((offset, index) => (
          <Image
            key={offset}
            src={src}
            alt=""
            width={SHEET.width}
            height={SHEET.height}
            unoptimized
            className="quiz-screen absolute top-0 h-full max-w-none"
            data-current={index === screen}
            style={{
              width: `${(SHEET.width / PHONE.width) * 100}%`,
              left: `${(-offset / PHONE.width) * 100}%`,
            }}
          />
        ))}
        {answers.map((answer, index) => {
          const [top, bottom] = answerEdges[screen][index];
          const picked = screen === index + 1;
          return (
            <button
              key={answer.label}
              type="button"
              aria-label={answer.label}
              aria-pressed={picked}
              onClick={() => {
                touchedRef.current = true;
                setScreen(picked ? 0 : index + 1);
              }}
              className="absolute left-[9%] w-[82%] cursor-pointer rounded-lg transition-colors hover:bg-[#005DF2]/5 active:bg-[#005DF2]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A25C5]"
              style={{
                top: `${(top / PHONE.height) * 100}%`,
                height: `${((bottom - top) / PHONE.height) * 100}%`,
              }}
            />
          );
        })}
      </div>
      <p className="mt-4 text-center text-xs italic leading-[150%] text-[#5f5f5f]">
        Tap an answer to see what might happen.
      </p>
      <p className="sr-only" aria-live="polite">
        {screen > 0 ? answers[screen - 1].outcome : ""}
      </p>
    </div>
  );
}
