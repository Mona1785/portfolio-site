import localFont from "next/font/local";
import { CaseStudies } from "@/components/landing/case-studies";
import { Industries } from "@/components/landing/industries";
import { Reveal } from "@/components/landing/reveal";
import { SmoothScroll } from "@/components/landing/smooth-scroll";
import { TrustedBy } from "@/components/landing/trusted-by";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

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
      <SmoothScroll />
      <SiteHeader />

      <main className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-x-12 gap-y-14 px-5 pt-8 pb-20 sm:px-8 md:px-10 md:pt-12 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,22.5rem)_minmax(0,1fr)] xl:gap-x-20">
        {/* Stays in view beside the cards when the window is tall enough to
            show all of it. */}
        <div className="min-w-0 self-start lg:[@media(min-height:790px)]:sticky lg:[@media(min-height:790px)]:top-[8.5rem]">
          <Reveal immediate>
            <h1
              className={`${newsreader.className} text-[2.25rem] leading-[1.08] tracking-[-0.015em] text-balance sm:text-[2.75rem] lg:text-[2.125rem] xl:text-[2.5rem]`}
            >
              A professional product designer,{" "}
              <span className="block text-white/55">helping you ship faster</span>
            </h1>
          </Reveal>

          <Reveal immediate delay={75} className="mt-9">
            <TrustedBy />
          </Reveal>

          <Reveal immediate delay={150} className="mt-10">
            <Industries />
          </Reveal>
        </div>

        <CaseStudies />
      </main>

      <SiteFooter />
    </div>
  );
}
