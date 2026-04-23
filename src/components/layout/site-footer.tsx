import Link from "next/link";

export function SiteFooter() {
  return (
    <footer id="contact" className="mt-8 bg-[#0c0c0c] text-white">
      <div className="mx-auto w-full max-w-6xl px-5 pt-14 pb-8 sm:px-8 md:px-10">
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
            <span
              aria-hidden="true"
              className="inline-block h-4 w-4 bg-white transition-colors group-hover:bg-[#888FFF]"
              style={{
                WebkitMaskImage: "url(/icons/chevron-up.svg)",
                maskImage: "url(/icons/chevron-up.svg)",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
                WebkitMaskSize: "contain",
                maskSize: "contain",
              }}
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
