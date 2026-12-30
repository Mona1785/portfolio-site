import { CaseStudies } from "@/components/landing/case-studies";
import { Industries } from "@/components/landing/industries";
import { Reveal } from "@/components/landing/reveal";
import { SmoothScroll } from "@/components/landing/smooth-scroll";
import { TrustedBy } from "@/components/landing/trusted-by";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { displayFont } from "@/components/ui/display-font";
import { homeMetadata, homeStructuredData } from "@/data/seo";

export const metadata = homeMetadata;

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

      <main className="home-columns mx-auto grid w-full max-w-7xl grid-cols-1 gap-x-12 gap-y-8 px-5 pt-6 pb-20 sm:gap-y-12 sm:px-8 md:px-10 md:pt-12 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] xl:gap-x-20">
        <Reveal immediate className="lg:col-span-2">
          <h1
            className={`${displayFont.className} text-[2.25rem] leading-[1.05] tracking-[-0.02em] text-balance sm:text-[3.75rem] lg:text-[4.5rem] xl:text-[5.25rem]`}
          >
            AI Product Designer{" "}
            <span className="block">helping you ship faster</span>
          </h1>
        </Reveal>

        {/* Stays in view beside the cards. See `.home-intro` in globals.css. */}
        <div className="home-intro min-w-0 space-y-6 self-start sm:space-y-10">
          <Reveal immediate delay={75}>
            <TrustedBy />
          </Reveal>

          <Reveal immediate delay={150}>
            <Industries />
          </Reveal>
        </div>

        <CaseStudies />
      </main>

      <SiteFooter />
    </div>
  );
}
