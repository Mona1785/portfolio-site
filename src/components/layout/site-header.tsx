import Image from "next/image";
import Link from "next/link";
import { ContactButton, ContactDialog } from "@/components/layout/contact-dialog";
import { LiquidGlass } from "@/components/ui/liquid-glass";

export function SiteHeader() {
  return (
    <>
      <header
        className="pointer-events-none fixed inset-x-0 top-3 z-50 mx-auto w-full max-w-7xl px-3 sm:px-5 md:px-7"
      >
        <div className="pointer-events-auto relative isolate grid h-16 grid-cols-[1fr_auto] items-center gap-4 rounded-full px-3">
          <LiquidGlass />
          <Link
            href="/"
            className="flex min-h-11 min-w-0 items-center gap-3 justify-self-start"
          >
            <Image
              src="/mona.avif"
              alt="Mona’s profile photo"
              width={600}
              height={600}
              className="h-[40px] w-[40px] shrink-0 rounded-full object-cover"
              priority
            />
            <span className="min-w-0 text-[length:min(0.875rem,4.6vw)] leading-tight font-medium tracking-tight">
              Momina Rehman
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <nav className="hidden text-sm font-medium md:block">
              <a
                href="https://www.linkedin.com/in/mominarehman/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center px-2 transition-colors hover:text-[#A5AAFF] active:font-bold"
              >
                LinkedIn
              </a>
            </nav>
            <ContactButton className="inline-flex min-h-11 items-center rounded-full bg-foreground px-4 text-[length:min(0.875rem,4.6vw)] font-medium text-[#151515] transition hover:bg-white hover:text-[#1A25C5] active:font-bold" />
          </div>
        </div>
      </header>
      <ContactDialog />
      <div aria-hidden="true" className="h-[88px]" />
    </>
  );
}
