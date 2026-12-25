import Image from "next/image";
import type { CSSProperties } from "react";
import { PlayInView } from "./play-in-view";

/**
 * One very tall picture, split into bands that arrive as the reader reaches
 * them. A band can also be cut into columns, which arrive one after another.
 */
export function PictureBands({
  src,
  alt,
  width,
  height,
  bands,
  sizes,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Where each band ends, from top to bottom, in the picture's own pixels. */
  bands: { end: number; cuts?: number[] }[];
  sizes: string;
  className?: string;
}) {
  return (
    <div role="img" aria-label={alt} className={className}>
      {bands.map(({ end, cuts = [] }, band) => {
        const top = band === 0 ? 0 : bands[band - 1].end;
        const size = end - top;
        const edges = [0, ...cuts, width];

        return (
          <PlayInView key={top} className="flex" threshold={0.2}>
            {edges.slice(1).map((right, column) => {
              const left = edges[column];
              return (
                <div
                  key={left}
                  className="screen-row-item relative overflow-hidden"
                  style={
                    {
                      "--order": column,
                      width: `${((right - left) / width) * 100}%`,
                      aspectRatio: `${right - left} / ${size}`,
                    } as CSSProperties
                  }
                >
                  <Image
                    src={src}
                    alt=""
                    width={width}
                    height={height}
                    sizes={sizes}
                    className="absolute max-w-none"
                    style={{
                      width: `${(width / (right - left)) * 100}%`,
                      height: `${(height / size) * 100}%`,
                      left: `${(-left / (right - left)) * 100}%`,
                      top: `${(-top / size) * 100}%`,
                    }}
                  />
                </div>
              );
            })}
          </PlayInView>
        );
      })}
    </div>
  );
}
