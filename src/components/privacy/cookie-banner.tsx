"use client";

import Link from "next/link";
import { LiquidGlass } from "@/components/ui/liquid-glass";
import { saveCookieChoice, useCookieChoice } from "@/lib/cookie-choice";

export const COOKIE_BANNER_ID = "cookie-banner";

// One style for both buttons, so neither answer is pushed on the visitor.
const buttonClass =
  "inline-flex h-11 flex-1 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 text-sm font-medium text-white transition hover:border-white hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:flex-none";

export function CookieBanner() {
  const state = useCookieChoice();
  if (!state?.bannerOpen) return null;

  return (
    <section
      id={COOKIE_BANNER_ID}
      tabIndex={-1}
      aria-label="Analytics cookies"
      className="cookie-banner fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-7xl px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] outline-none sm:px-5 md:px-7"
    >
      <div className="relative isolate flex flex-col gap-4 rounded-[1.75rem] p-5 text-white md:flex-row md:items-center md:justify-between md:gap-10 md:px-7">
        <LiquidGlass radius={28} blur={14} />
        <p className="max-w-[44rem] text-sm leading-6">
          May I please use analytics cookies? They show me how people click and
          scroll through my portfolio, so I can improve it. I use Microsoft
          Clarity for this, and it only runs if you accept.{" "}
          <Link
            href="/privacy-policy"
            className="font-medium whitespace-nowrap underline decoration-[#888FFF] decoration-2 underline-offset-4 transition-colors hover:decoration-white"
          >
            Privacy policy
          </Link>
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={() => saveCookieChoice("declined")}
            className={buttonClass}
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => saveCookieChoice("accepted")}
            className={buttonClass}
          >
            Accept
          </button>
        </div>
      </div>
    </section>
  );
}
