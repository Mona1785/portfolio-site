"use client";

import manifest from "./image-manifest.json";

const images: Record<string, { base: string; widths: number[] }> = manifest;

/** Points next/image at the files made by scripts/optimize-images.mjs. */
export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
}) {
  const image = images[src];
  if (!image) return src;
  const match =
    image.widths.find((w) => w >= width) ?? image.widths[image.widths.length - 1];
  return `${image.base}-${match}.avif`;
}
