import Link from "next/link";
import { MistyGlass } from "@/components/layout/misty-glass";
import { MaskedChevron } from "@/components/ui/masked-chevron";

export function SiteFooter() {
  return (
    <footer id="contact" className="misty-glass text-white">
      <MistyGlass />
      <div className="mx-auto w-full max-w-7xl px-5 pt-14 pb-[calc(2rem+env(safe-area-inset-bottom))] sm:px-8 md:px-10">
        <p className="text-sm italic text-[#eef1f8]">
          Crafted in Figma. Built with Claude.
        </p>

        <div className="mt-7 flex flex-col text-base">
          <a
            href="mailto:info@hello-mona.com"
            className="flex min-h-11 w-fit items-center transition-colors hover:text-[#D0D3FF] active:font-bold"
          >
            info@hello-mona.com
          </a>
          <a
            href="https://www.linkedin.com/in/mominarehman/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 w-fit items-center transition-colors hover:text-[#D0D3FF] active:font-bold"
          >
            LinkedIn
          </a>
          <Link
            href="/privacy-policy"
            className="flex min-h-11 w-fit items-center transition-colors hover:text-[#D0D3FF] active:font-bold"
          >
            Privacy policy
          </Link>
          <a
            href="#top"
            className="group flex min-h-11 w-fit items-center gap-2 transition-colors hover:text-[#D0D3FF] active:font-bold"
          >
            <MaskedChevron
              direction="up"
              className="inline-block h-4 w-4 bg-white transition-colors group-hover:bg-[#D0D3FF]"
            />
            Back to top
          </a>
        </div>

        <p className="mt-10 text-center text-xs text-[#eef1f8]">
          © 2026 Momina Rehman. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
