import localFont from "next/font/local";
import { CaseStudies } from "@/components/landing/case-studies";
import { Industries } from "@/components/landing/industries";
import { Reveal } from "@/components/landing/reveal";
import { SmoothScroll } from "@/components/landing/smooth-scroll";
import { TrustedBy } from "@/components/landing/trusted-by";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { homeMetadata, homeStructuredData } from "@/data/seo";

export const metadata = homeMetadata;

// Headline only. Cut from the variable font at weight 400 and optical size 40,
// so the browser downloads one small file.
const newsreader = localFont({
  src: "./fonts/Newsreader-Display-Regular.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  adjustFontFallback: "Times New Roman",
  fallback: ["Georgia", "serif"],
});

export default function Home() {
  return (
    <div id="top" className="page-backdrop">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <SmoothScroll />
      <SiteHeader />

      <main className="home-columns mx-auto grid w-full max-w-7xl grid-cols-1 gap-x-12 gap-y-14 px-5 pt-8 pb-20 sm:px-8 md:px-10 md:pt-12 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,22.5rem)_minmax(0,1fr)] xl:gap-x-20">
        {/* Stays in view beside the cards, and tightens up in short windows so
            all of it fits. See `.home-intro` in globals.css. */}
        <div className="home-intro min-w-0 self-start">
          <Reveal immediate>
            <h1
              className={`${newsreader.className} text-[2.25rem] leading-[1.08] tracking-[-0.015em] text-balance sm:text-[2.75rem] lg:text-[2.125rem] xl:text-[2.5rem]`}
            >
              Product designer{" "}
              <span className="block">helping you ship faster</span>
            </h1>
          </Reveal>

          <Reveal immediate delay={75} className="home-intro-block mt-9">
            <TrustedBy />
          </Reveal>

          <Reveal immediate delay={150} className="home-intro-block mt-10">
            <Industries />
          </Reveal>
        </div>

        <CaseStudies />
      </main>

      <SiteFooter />
    </div>
  );
}
