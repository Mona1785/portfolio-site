import Image from "next/image";
import { SmoothScroll } from "@/components/landing/smooth-scroll";
import { Reveal } from "@/components/landing/reveal";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { BackToHomeSection } from "@/components/layout/back-to-home-section";
import { ProjectOtherProjectsCarousel } from "@/components/projects/project-other-projects-carousel";
import { getOtherProjectPageCarouselItems } from "@/data/other-projects-carousel";

const OVERVIEW =
  "Love of Type is a visual exploration of letterforms, spacing, and rhythm through expressive typographic compositions. I experimented with scale, contrast, distortion, and grid tension to build a cohesive poster-style series.";

const IMAGES = [
  "/side_projects/Love_of_type/1.avif",
  "/side_projects/Love_of_type/2.avif",
  "/side_projects/Love_of_type/3.avif",
  "/side_projects/Love_of_type/4.avif",
  "/side_projects/Love_of_type/5.avif",
  "/side_projects/Love_of_type/6.avif",
  "/side_projects/Love_of_type/7.avif",
  "/side_projects/Love_of_type/8.avif",
  "/side_projects/Love_of_type/9.avif",
] as const;

export default function LoveOfTypeSideProjectPage() {
  return (
    <div id="top" className="bg-white text-[#151515]">
      <SmoothScroll />
      <SiteHeader />

      <main className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:px-10 md:py-24">
        <Reveal immediate as="section" className="max-w-3xl">
          <h1 className="text-3xl font-medium leading-tight tracking-tight text-[#151515] sm:text-4xl">
            Project overview
          </h1>
          <p className="mt-6 text-base font-normal leading-7 text-[#151515] sm:text-lg sm:leading-8">
            {OVERVIEW}
          </p>
        </Reveal>

        <div className="mt-10 space-y-6 md:mt-12 md:space-y-8">
          {IMAGES.map((src, index) => (
            <Reveal key={src} delay={80 + index * 40}>
              <Image
                src={src}
                alt={`Love of Type composition ${index + 1}`}
                width={2320}
                height={3279}
                sizes="(max-width: 768px) 100vw, 600px"
                className="mx-auto h-auto w-full max-w-xl object-contain"
              />
            </Reveal>
          ))}
        </div>
      </main>

      <ProjectOtherProjectsCarousel
        items={getOtherProjectPageCarouselItems("")}
      />
      <BackToHomeSection />

      <SiteFooter />
    </div>
  );
}
