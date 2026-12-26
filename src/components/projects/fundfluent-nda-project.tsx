import Image from "next/image";
import { Reveal } from "@/components/landing/reveal";
import { BackToHomeSection } from "@/components/layout/back-to-home-section";
import { ProjectOtherProjectsCarousel } from "@/components/projects/project-other-projects-carousel";
import { getOtherProjectPageCarouselItems } from "@/data/other-projects-carousel";
import { headlines } from "@/data/headlines";

const OVERVIEW =
  "FundFluent is a funding platform that helps businesses discover verified grants, loans, and startup programmes, manage applications in a team workspace, and organise documents in a secure data vault. Under NDA, I designed key product experiences across funding discovery, filtering, application workflows, and document management.";

export function FundfluentNdaProject() {
  return (
    <>
      <main className="mx-auto w-full max-w-6xl px-5 pb-12 pt-12 sm:px-8 md:px-10 md:pb-16 md:pt-16">
        <Reveal immediate as="section" className="max-w-3xl">
          <h1 className="text-[1.75rem] font-medium leading-[120%] tracking-tight text-balance sm:text-[2.5rem]">
            {headlines.fundfluent}
          </h1>
          <p className="mt-6 text-base font-normal leading-7 text-foreground sm:text-lg sm:leading-8">
            {OVERVIEW}
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-10 md:mt-12">
          <Image
            src="/other-projects/Fund_Fluent/fund-fluent-image.avif"
            alt="FundFluent dashboard and funding workspace"
            width={4722}
            height={2857}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1152px"
            className="h-auto w-full object-contain"
          />
        </Reveal>
      </main>

      <ProjectOtherProjectsCarousel
        items={getOtherProjectPageCarouselItems("fundfluent-nda")}
      />
      <BackToHomeSection />
    </>
  );
}
