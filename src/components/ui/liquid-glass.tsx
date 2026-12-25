"use client";

import { useEffect, useId, useRef, useState } from "react";

/** How far in from the edge the glass bends light, and by how much (px). */
const BEZEL = 22;
const STRENGTH = 56;

type Lens = { url: string; width: number; height: number };

/**
 * Only Chromium can run an SVG filter on what is behind an element. Firefox and
 * Safari either ignore it or draw nothing, and CSS can't tell them apart.
 */
function canBendLight() {
  const brands = (
    navigator as Navigator & {
      userAgentData?: { brands: { brand: string }[] };
    }
  ).userAgentData?.brands;
  return Boolean(
    brands?.some(({ brand }) => brand === "Chromium") &&
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-transparency: reduce)").matches,
  );
}

/**
 * Draws a lens with rounded corners as a displacement map: red moves pixels sideways,
 * green moves them up and down, and mid-grey leaves them alone.
 */
function drawLens(width: number, height: number, corner: number): Lens | null {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return null;

  const image = context.createImageData(width, height);
  const radius = Math.min(corner, width / 2, height / 2);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      // From the nearest point of the shape inset by its radius to this pixel.
      // For a capsule, that shape is its centre line.
      const px = x + 0.5;
      const py = y + 0.5;
      const dx = px - Math.min(Math.max(px, radius), width - radius);
      const dy = py - Math.min(Math.max(py, radius), height - radius);
      const distance = Math.hypot(dx, dy);
      const depth = Math.min(1, Math.max(0, (radius - distance) / BEZEL));
      // Steepest at the rim, flat by the end of the bezel.
      const bend = distance > 0 ? (1 - depth) ** 2 / distance : 0;
      const i = (y * width + x) * 4;
      image.data[i] = 128 - dx * bend * 127;
      image.data[i + 1] = 128 - dy * bend * 127;
      image.data[i + 2] = 128;
      image.data[i + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  return { url: canvas.toDataURL(), width, height };
}

/**
 * Glass that fills its parent, which must be positioned, isolated and rounded.
 * It is a capsule unless `radius` gives the corners a size of their own (px).
 * `blur` (px) frosts it more, for glass that holds more than a line of text.
 * Every browser gets the frosted version from `.liquid-glass`. Desktop Chrome
 * and Edge also bend the page around the edges, like a real lens.
 */
export function LiquidGlass({
  radius = Infinity,
  blur = 3,
}: {
  radius?: number;
  blur?: number;
}) {
  const id = `lens-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  const ref = useRef<HTMLDivElement | null>(null);
  const [lens, setLens] = useState<Lens | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !canBendLight()) return;

    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const { offsetWidth, offsetHeight } = node;
        if (offsetWidth && offsetHeight) {
          setLens(drawLens(offsetWidth, offsetHeight, radius));
        }
      });
    });
    observer.observe(node);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [radius]);

  return (
    <>
      {lens ? (
        <svg aria-hidden="true" width="0" height="0" className="absolute">
          <filter
            id={id}
            filterUnits="userSpaceOnUse"
            x="0"
            y="0"
            width={lens.width}
            height={lens.height}
            colorInterpolationFilters="sRGB"
          >
            <feImage
              href={lens.url}
              x="0"
              y="0"
              width={lens.width}
              height={lens.height}
              result="lens"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="lens"
              scale={STRENGTH}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>
      ) : null}
      <div
        ref={ref}
        aria-hidden="true"
        className="liquid-glass"
        style={
          lens
            ? {
                backdropFilter: `blur(${blur}px) url(#${id}) saturate(180%) brightness(0.5)`,
              }
            : undefined
        }
      />
    </>
  );
}
