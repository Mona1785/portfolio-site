import localFont from "next/font/local";

/**
 * The serif, for the homepage headline, project titles and lead results only.
 * Cut from the variable font at weight 400 and optical size 40, so the browser
 * downloads one small file.
 */
export const displayFont = localFont({
  src: "../../app/fonts/Newsreader-Display-Regular.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  adjustFontFallback: "Times New Roman",
  fallback: ["Georgia", "serif"],
});
