"use client";

import { flushSync } from "react-dom";
import { COOKIE_BANNER_ID } from "@/components/privacy/cookie-banner";
import { openCookieBanner, useCookieChoice } from "@/lib/cookie-choice";

export function ChangeCookieChoice() {
  const state = useCookieChoice();
  const choice = state?.choice;

  return (
    <div className="flex flex-col items-start gap-4">
      <p role="status">
        {choice === "accepted"
          ? "Right now, analytics cookies are on because you accepted them."
          : choice === "declined"
            ? "Right now, analytics cookies are off because you declined them."
            : "Right now, analytics cookies are off because you haven’t chosen yet."}
      </p>
      <button
        type="button"
        onClick={() => {
          // The banner is at the other end of the page's tab order, so take
          // keyboard and screen reader users to it.
          flushSync(openCookieBanner);
          document.getElementById(COOKIE_BANNER_ID)?.focus();
        }}
        className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-foreground px-5 text-sm font-medium text-[#151515] transition hover:bg-white hover:text-[#1A25C5] active:font-bold"
      >
        Change my cookie choice
      </button>
    </div>
  );
}
