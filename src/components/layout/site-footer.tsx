import Link from "next/link";
import type { Tone } from "@/components/layout/site-header";
import { MaskedChevron } from "@/components/ui/masked-chevron";

export function SiteFooter({ tone = "light" }: { tone?: Tone }) {
  const dark = tone === "dark";

  return (
    <footer id="contact" className={`text-white ${dark ? "border-t border-white/10" : "mt-8 bg-[#0c0c0c]"}`}>
      <div className={`mx-auto w-full px-5 pt-14 pb-[calc(2rem+env(safe-area-inset-bottom))] sm:px-8 md:px-10 ${dark ? "max-w-7xl" : "max-w-6xl"}`}>
        <p className="text-sm italic text-white/70">
          Crafted in Figma. Built with Cursor.
        </p>

        <div className="mt-10 flex flex-col gap-5 text-base">
          <a
            href="mailto:info@hello-mona.com"
            className="w-fit transition-colors hover:text-[#888FFF] active:font-bold"
          >
            info@hello-mona.com
          </a>
          <Link
            href="/#work"
            className="w-fit transition-colors hover:text-[#888FFF] active:font-bold"
          >
            Work
          </Link>
          <a
            href="https://www.linkedin.com/in/mominarehman/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit transition-colors hover:text-[#888FFF] active:font-bold"
          >
            LinkedIn
          </a>
          <a
            href="#top"
            className="group flex w-fit items-center gap-2 transition-colors hover:text-[#888FFF] active:font-bold"
          >
            <MaskedChevron
              direction="up"
              className="inline-block h-4 w-4 bg-white transition-colors group-hover:bg-[#888FFF]"
            />
            Back to top
          </a>
        </div>

        <p className="mt-10 text-center text-xs text-white/50">
          © 2026 Momina Rehman. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
