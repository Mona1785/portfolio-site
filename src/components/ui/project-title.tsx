import type { ReactNode } from "react";
import { displayFont } from "@/components/ui/display-font";

/** The headline at the top of every project page. */
export function ProjectTitle({ children }: { children: ReactNode }) {
  return (
    <h1
      className={`${displayFont.className} text-[2.25rem] leading-[1.08] tracking-[-0.015em] text-balance sm:text-[3.25rem]`}
    >
      {children}
    </h1>
  );
}
