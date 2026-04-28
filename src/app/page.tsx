import { CaseStudies } from "@/components/landing/case-studies";
import { OtherProjects } from "@/components/landing/other-projects";
import { SideProjects } from "@/components/landing/side-projects";
import { AnimatedPhrases } from "@/components/landing/animated-phrases";
import { TrustedBy } from "@/components/landing/trusted-by";
import { SmoothScroll } from "@/components/landing/smooth-scroll";
import { Reveal } from "@/components/landing/reveal";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export default function Home() {
  return (
    <div id="top" className="bg-white text-[#151515]">
      <SmoothScroll />
      <SiteHeader />

      <main>
        <Reveal immediate as="section" className="mx-auto w-full max-w-6xl px-5 pb-12 pt-10 sm:px-8 md:px-10 md:pt-16">
          <h1 className="mt-2 max-w-[61.25rem] text-[2.025rem] leading-[1.15] font-medium tracking-tight text-balance sm:text-[2.5rem]">
            A professional{" "}
            <span className="text-[#1A25C5]">Product Designer</span> helping
            you ship faster. Also{" "}
            <AnimatedPhrases />
          </h1>
        </Reveal>

        <Reveal immediate delay={75}>
          <TrustedBy />
        </Reveal>

        <CaseStudies />

        <OtherProjects />

        <SideProjects />
      </main>

      <SiteFooter />
    </div>
  );
}
