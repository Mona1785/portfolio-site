import type { CSSProperties } from "react";

/** Background colour of each brand's cover, which spills into its homepage card. */
const TINTS: Record<string, string> = {
  SudoStudy: "#4f71bb",
  UNATION: "#ef426f",
  Gaia: "#03e79c",
  Parentify: "#0a56e7",
  "Freakn Fast": "#e92e47",
  "Smarta Work": "#8fa6d8",
  FWIW: "#2352e8",
  FundFluent: "#ee4560",
};

/** Style for a `.home-card`. Unknown brands get the neutral tint. */
export function brandTint(brandName: string): CSSProperties | undefined {
  const tint = TINTS[brandName];
  return tint ? ({ "--tint": tint } as CSSProperties) : undefined;
}
