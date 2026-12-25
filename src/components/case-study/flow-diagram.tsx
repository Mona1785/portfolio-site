"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { HoverEnlarge } from "@/components/ui/hover-enlarge";

/** White space around the enlarged drawing, as a share of its longer side. */
const MARGIN = 0.07;
const UPRIGHT_PHONE = "(max-width: 640px) and (orientation: portrait)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(UPRIGHT_PHONE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** A user flow on white that enlarges on hover, tap or keyboard. */
export function FlowDiagram({
  src,
  alt,
  caption,
  label,
  width,
  height,
  maxWidth,
}: {
  src: string;
  alt: string;
  caption: string;
  /** Names the drawing for screen readers, such as "old user flow". */
  label: string;
  width: number;
  height: number;
  maxWidth: string;
}) {
  const uprightPhone = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(UPRIGHT_PHONE).matches,
    () => false,
  );
  // A wide drawing already fills an upright phone, so it enlarges on its side.
  const sideways = uprightPhone && width > height * 1.5;
  const margin = Math.max(width, height) * MARGIN;
  const fullWidth = width + margin * 2;
  const fullHeight = height + margin * 2;

  return (
    <figure className="flex flex-col items-center gap-4 text-center text-white/60">
      <figcaption className="text-xs italic leading-[150%]">
        {caption}
      </figcaption>
      <div className="w-full" style={{ maxWidth }}>
        <HoverEnlarge
          label={label}
          ratio={sideways ? fullHeight / fullWidth : fullWidth / fullHeight}
          className="rounded-xl bg-white p-5"
          panelClassName="bg-white [container-type:size]"
          enlarged={
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              loading="eager"
              className="absolute top-1/2 left-1/2 h-auto max-w-none"
              style={{
                width: `${(width / fullWidth) * 100}${sideways ? "cqh" : "cqw"}`,
                transform: `translate(-50%, -50%)${sideways ? " rotate(90deg)" : ""}`,
              }}
            />
          }
        >
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            className="h-auto w-full"
          />
        </HoverEnlarge>
      </div>
    </figure>
  );
}
