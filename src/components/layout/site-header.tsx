import Image from "next/image";
import Link from "next/link";
import { MobileNav } from "@/components/landing/mobile-nav";
import { LiquidGlass } from "@/components/ui/liquid-glass";

export function SiteHeader() {
  return (
    <>
      <header
        className="pointer-events-none fixed inset-x-0 top-3 z-50 mx-auto w-full max-w-7xl px-3 sm:px-5 md:px-7"
      >
        <div className="pointer-events-auto relative isolate grid h-16 grid-cols-[1fr_auto] items-center gap-4 rounded-full px-3 md:grid-cols-[1fr_auto_1fr]">
          <LiquidGlass />
          <Link
            href="/"
            className="flex items-center gap-3 justify-self-start"
          >
            <Image
              src="/mona.avif"
              alt="Mona’s profile photo"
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
              className="transition-colors hover:text-[#A5AAFF] active:font-bold"
            >
              Work
            </Link>
            <a
              href="https://www.linkedin.com/in/mominarehman/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#A5AAFF] active:font-bold"
            >
              LinkedIn
            </a>
          </nav>
          <a
            href="mailto:info@hello-mona.com"
            className="hidden h-10 items-center justify-self-end rounded-full bg-foreground px-4 text-sm font-medium text-[#151515] transition hover:bg-white hover:text-[#1A25C5] active:font-bold md:inline-flex"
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
