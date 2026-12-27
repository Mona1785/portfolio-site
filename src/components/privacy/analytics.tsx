"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import Script from "next/script";
import { useEffect } from "react";
import { CLARITY_PROJECT_ID, GOOGLE_ANALYTICS_ID } from "@/data/analytics";
import { deleteAnalyticsCookies, useCookieChoice } from "@/lib/cookie-choice";

/**
 * Microsoft's snippet, plus the consent signal Clarity needs for visitors from
 * the UK, EEA and Switzerland. Consent for advertising storage is
 * always refused, because the banner doesn't ask for it.
 */
const clarityScript = `
  (function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
  })(window,document,"clarity","script","${CLARITY_PROJECT_ID}");
  window.clarity("consentv2",{ad_Storage:"denied",analytics_Storage:"granted"});
`;

/** Loads nothing until the visitor accepts analytics cookies. */
export function Analytics() {
  const choice = useCookieChoice()?.choice;

  // Catches a cookie that a tool wrote as the page closed after a decline.
  useEffect(() => {
    if (choice === "declined") deleteAnalyticsCookies();
  }, [choice]);

  if (choice !== "accepted") return null;
  return (
    <>
      <GoogleAnalytics gaId={GOOGLE_ANALYTICS_ID} />
      {CLARITY_PROJECT_ID ? (
        // The id can't be "clarity": browsers would then make window.clarity
        // this element, and Clarity's own function would never be set up.
        <Script
          id="microsoft-clarity"
          dangerouslySetInnerHTML={{ __html: clarityScript }}
        />
      ) : null}
    </>
  );
}
