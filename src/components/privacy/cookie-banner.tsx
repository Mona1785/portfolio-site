"use client";

import Link from "next/link";
import { saveCookieChoice, useCookieChoice } from "@/lib/cookie-choice";

export const COOKIE_BANNER_ID = "cookie-banner";

// One style for both buttons, so neither answer is pushed on the visitor.
const buttonClass =
  "inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-full border border-white/40 px-6 text-sm font-medium text-white transition hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:flex-none";

export function CookieBanner() {
  const state = useCookieChoice();
  if (!state?.bannerOpen) return null;

  // The background is 98% solid on purpose. Behind a fully solid bar, Chrome
  // leaves a strip of the footer's canvas undrawn.
  return (
    <section
      id={COOKIE_BANNER_ID}
      tabIndex={-1}
      aria-label="Analytics cookies"
      className="cookie-banner fixed inset-x-0 bottom-0 z-40 border-t border-white/20 bg-[#121216]/98 pb-[env(safe-area-inset-bottom)] text-white outline-none"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-5 py-5 sm:px-8 md:flex-row md:items-center md:justify-between md:gap-10 md:px-10 md:py-6">
        <p className="max-w-[44rem] text-sm leading-6">
          May I please use analytics cookies? They show me how people click and
          scroll through my portfolio, so I can improve it. I use Microsoft
          Clarity for this, and it only runs if you accept.{" "}
          <Link
            href="/privacy-policy"
            className="font-medium whitespace-nowrap underline decoration-white decoration-1 underline-offset-4 transition-colors hover:text-[#D0D3FF] hover:decoration-[#D0D3FF]"
          >
            Privacy policy
          </Link>
        </p>
        <div className="flex shrink-0 flex-wrap gap-3">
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
