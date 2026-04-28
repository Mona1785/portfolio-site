const maskStyle = {
  WebkitMaskImage: "url(/icons/chevron-up.svg)",
  maskImage: "url(/icons/chevron-up.svg)",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskPosition: "center",
  maskPosition: "center",
  WebkitMaskSize: "contain",
  maskSize: "contain",
} as const;

type Direction = "up" | "right" | "left";

const rotation: Record<Direction, string> = {
  up: "rotate(0deg)",
  right: "rotate(90deg)",
  left: "rotate(-90deg)",
};

type Props = {
  direction: Direction;
  className?: string;
};

/** Same asset as footer “Back to top”; rotate for carousel arrows. */
export function MaskedChevron({ direction, className }: Props) {
  return (
    <span
      aria-hidden
      className={className ?? "inline-block h-4 w-4 bg-white"}
      style={{
        ...maskStyle,
        transform: rotation[direction],
      }}
    />
  );
}
