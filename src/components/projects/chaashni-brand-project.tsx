import Image from "next/image";
import { Reveal } from "@/components/landing/reveal";
import { BackToHomeSection } from "@/components/layout/back-to-home-section";
import { ProjectOtherProjectsCarousel } from "@/components/projects/project-other-projects-carousel";
import { getOtherProjectPageCarouselItems } from "@/data/other-projects-carousel";

const OVERVIEW =
  "Chaashni is a chocolate brand identity and packaging project built around ethical sourcing, fair trade, and cultural storytelling. I designed the visual identity, logo, packaging system, and supporting brand collateral, creating a distinctive look that connected the product to its values, origins, and packaging experience.";

export function ChaashniBrandProject() {
  return (
    <>
      <main className="mx-auto w-full max-w-6xl px-5 pb-10 pt-12 sm:px-8 md:px-10 md:pb-12 md:pt-16">
        <Reveal immediate as="section" className="max-w-3xl">
          <h1 className="text-3xl font-medium leading-tight tracking-tight text-[#151515] sm:text-4xl">
            Project overview
          </h1>
          <p className="mt-6 text-base font-normal leading-7 text-[#151515] sm:text-lg sm:leading-8">
            {OVERVIEW}
          </p>
        </Reveal>
      </main>

      <Reveal immediate>
        <Image
          src="/other-projects/chaashni/1-chaasni-cover.avif"
          alt="Chaashni cover composition"
          width={5760}
          height={3916}
          priority
          sizes="100vw"
          className="h-auto w-full object-contain"
        />
      </Reveal>

      <main className="mx-auto w-full max-w-3xl px-10 py-10 sm:px-20 md:px-28 md:py-12">
        <Reveal delay={80}>
          <Image
            src="/other-projects/chaashni/2.avif"
            alt="Chaashni logo and visual identity details"
            width={2251}
            height={2004}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1152px"
            className="h-auto w-full object-contain"
          />
        </Reveal>
      </main>

      <div className="space-y-0">
        <Reveal delay={120}>
          <Image
            src="/other-projects/chaashni/3.avif"
            alt="Chaashni packaging mockup front"
            width={5760}
            height={3444}
            sizes="100vw"
            className="h-auto w-full object-contain"
          />
        </Reveal>
        <Reveal delay={160}>
          <Image
            src="/other-projects/chaashni/4.avif"
            alt="Chaashni packaging mockup reverse and variants"
            width={5760}
            height={8016}
            sizes="100vw"
            className="h-auto w-full object-contain"
          />
        </Reveal>
        <Reveal delay={200}>
          <Image
            src="/other-projects/chaashni/5.avif"
            alt="Chaashni visual system applications"
            width={5760}
            height={7316}
            sizes="100vw"
            className="h-auto w-full object-contain"
          />
        </Reveal>
      </div>

      <main className="mx-auto w-full max-w-6xl px-10 pt-14 pb-24 sm:px-16 sm:pt-16 sm:pb-28 md:px-24 md:pt-20 md:pb-32">
        <Reveal delay={240}>
          <Image
            src="/other-projects/chaashni/6.avif"
            alt="Chaashni brand closing layout"
            width={3480}
            height={3040}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1152px"
            className="h-auto w-full object-contain"
          />
        </Reveal>
      </main>

      <ProjectOtherProjectsCarousel
        items={getOtherProjectPageCarouselItems("chaashni-brand")}
      />
      <BackToHomeSection />
    </>
  );
}
