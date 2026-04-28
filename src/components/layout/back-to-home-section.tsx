import Link from "next/link";
import { Reveal } from "@/components/landing/reveal";

/** Same layout and styling as the link below “Other projects” on case study pages. */
export function BackToHomeSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 md:px-10 md:py-12">
        <Reveal>
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#151515] transition-colors hover:text-[#888FFF]"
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
