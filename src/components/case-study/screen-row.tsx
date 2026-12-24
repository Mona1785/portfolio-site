import Image from "next/image";
import type { CSSProperties } from "react";
import { PlayInView } from "./play-in-view";

/**
 * One picture that holds several screens side by side. The screens arrive one
 * after another. On phones the row can be swiped, so each screen stays readable.
 */
export function ScreenRow({
  src,
  alt,
  width,
  height,
  cuts,
  caption,
  captionHidden = false,
  swipeOnPhone = true,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Where to cut the picture, in its own pixels, from left to right. */
  cuts: number[];
  caption: string;
  captionHidden?: boolean;
  swipeOnPhone?: boolean;
}) {
  const edges = [0, ...cuts, width];
  const screens = edges.slice(1).map((end, index) => ({
    start: edges[index],
    size: end - edges[index],
  }));

  return (
    <figure className="flex flex-col gap-4">
      <figcaption
        className={
          captionHidden
            ? "sr-only"
            : "text-center text-xs italic leading-[150%] text-[#5f5f5f]"
        }
      >
        {caption}
      </figcaption>
      <PlayInView
        className={
          swipeOnPhone
            ? "screen-row-swipe -mx-5 overflow-x-auto overflow-y-hidden px-5 sm:mx-0 sm:overflow-visible sm:px-0"
            : ""
        }
      >
        <div
          role="img"
          aria-label={alt}
          className={`flex ${swipeOnPhone ? "w-[var(--phone-width)] sm:w-full" : "w-full"}`}
          style={
            {
              "--phone-width": `${screens.length * 66}vw`,
            } as CSSProperties
          }
        >
          {screens.map(({ start, size }, index) => (
            <div
              key={start}
              className="screen-row-item relative overflow-hidden"
              style={
                {
                  "--order": index,
                  width: `${(size / width) * 100}%`,
                  aspectRatio: `${size} / ${height}`,
                } as CSSProperties
              }
            >
              <Image
                src={src}
                alt=""
                width={width}
                height={height}
                unoptimized={src.endsWith(".svg")}
                sizes={
                  swipeOnPhone
                    ? `(max-width: 639px) ${screens.length * 66}vw, (max-width: 1152px) 100vw, 1152px`
                    : "(max-width: 1152px) 100vw, 1152px"
                }
                className="absolute top-0 h-full max-w-none"
                style={{
                  width: `${(width / size) * 100}%`,
                  left: `${(-start / size) * 100}%`,
                }}
              />
            </div>
          ))}
        </div>
      </PlayInView>
    </figure>
  );
}
