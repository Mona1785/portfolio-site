import Link from "next/link";
import { Reveal } from "@/components/landing/reveal";

/** Same layout and styling as the link below “Other projects” on case study pages. */
export function BackToHomeSection() {
  return (
    <section>
      <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 md:px-10 md:py-12">
        <Reveal>
          <Link
            href="/"
            className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-[#888FFF]"
          >
            <span
              aria-hidden="true"
              className="inline-block h-4 w-4 bg-current"
              style={{
                WebkitMaskImage: "url(/icons/chevron-left.svg)",
                maskImage: "url(/icons/chevron-left.svg)",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
                WebkitMaskSize: "contain",
                maskSize: "contain",
              }}
            />
            Back to home
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
