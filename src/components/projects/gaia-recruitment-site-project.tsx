import Image from "next/image";
import { Reveal } from "@/components/landing/reveal";
import { BackToHomeSection } from "@/components/layout/back-to-home-section";
import { ProjectOtherProjectsCarousel } from "@/components/projects/project-other-projects-carousel";
import { getGaiaRecruitmentSiteCarouselItems } from "@/data/other-projects-carousel";

const OVERVIEW =
  "For Gaia, I designed a scalable marketing website for an AI-powered recruitment platform shaping experiences for core product, outsourced, and hiring strategist journeys. I focused on translating complex information into a clear, conversion-led experience that could support growing content and multiple audience types.";

const MOCKUP_IMAGES = [
  {
    src: "/other-projects/Gaia_1_website/1.png",
    alt: "Gaia marketing website — desktop and mobile compositions with hero, globe section, and feature areas",
  },
  {
    src: "/other-projects/Gaia_1_website/2.png",
    alt: "Gaia website — candidate attraction and data-driven hiring pages",
  },
  {
    src: "/other-projects/Gaia_1_website/3.png",
    alt: "Gaia website — mobile flows and site footer",
  },
] as const;

const IMG_W = 4720;
const IMG_H = 3056;

export function GaiaRecruitmentSiteProject() {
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

        <div className="mt-14 flex flex-col gap-10 md:mt-20 md:gap-14">
          {MOCKUP_IMAGES.map((img, index) => (
            <Reveal key={img.src} delay={index === 0 ? 80 : 40 + index * 60}>
              <Image
                src={img.src}
                alt={img.alt}
                width={IMG_W}
                height={IMG_H}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1152px"
                className="h-auto w-full object-contain"
                priority={index === 0}
              />
            </Reveal>
          ))}
        </div>
      </main>

      <ProjectOtherProjectsCarousel items={getGaiaRecruitmentSiteCarouselItems()} />
      <BackToHomeSection />
    </>
  );
}
