import Image from "next/image";
import Link from "next/link";
import { MobileNav } from "@/components/landing/mobile-nav";

export function SiteHeader() {
  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 w-full backdrop-blur-[9px]"
        style={{ backgroundColor: "rgba(255, 255, 255, 0.9)" }}
      >
        <div className="mx-auto grid w-full max-w-6xl grid-cols-[1fr_auto] items-center gap-4 px-5 py-6 sm:px-8 md:grid-cols-[1fr_auto_1fr] md:px-10">
          <Link
            href="/"
            className="flex items-center gap-3 justify-self-start"
          >
            <Image
              src="/mona.avif"
              alt="Mona profile"
              width={600}
              height={600}
              className="h-10 w-10 rounded-full object-cover"
              priority
            />
            <span className="text-sm font-medium tracking-tight">
              Momina Rehman
            </span>
          </Link>
          <nav className="hidden items-center justify-center gap-8 text-sm font-medium md:flex">
            <Link
              href="/#work"
              className="transition-colors hover:text-[#888FFF] active:font-bold"
            >
              Work
            </Link>
            <a
              href="https://www.linkedin.com/in/mominarehman/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#888FFF] active:font-bold"
            >
              LinkedIn
            </a>
          </nav>
          <a
            href="mailto:info@hello-mona.com"
            className="hidden h-10 justify-self-end items-center rounded-full bg-[#151515] px-4 text-sm font-medium text-white transition hover:bg-black hover:text-[#888FFF] active:text-white active:font-bold md:inline-flex"
          >
            Contact me
          </a>
          <div className="justify-self-end md:hidden">
            <MobileNav />
          </div>
        </div>
      </header>
      <div aria-hidden="true" className="h-[88px]" />
    </>
  );
}
