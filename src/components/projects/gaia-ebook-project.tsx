import Image from "next/image";
import { Reveal } from "@/components/landing/reveal";
import { BackToHomeSection } from "@/components/layout/back-to-home-section";
import { ProjectOtherProjectsCarousel } from "@/components/projects/project-other-projects-carousel";
import { getOtherProjectPageCarouselItems } from "@/data/other-projects-carousel";

const OVERVIEW =
  "For Gaia, I designed a lead-generation eBook that presents recruitment-market insights in a clear visual narrative. The goal was to balance educational value with conversion intent, so the content remains easy to scan while still supporting sales conversations.";

const HERO = {
  src: "/other-projects/Gaia_ebook/cover-image.avif",
  alt: "Gaia eBook full-width cover image",
  width: 5760,
  height: 2692,
} as const;

const EBOOK_SPREADS = [
  { src: "/other-projects/Gaia_ebook/00-cover.avif", width: 3542, height: 2504 },
  { src: "/other-projects/Gaia_ebook/1.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/2.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/3.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/4.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/5.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/6.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/7.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/8.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/9.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/10.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/11.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/12.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/13.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/14.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/15.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/16.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/17.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/18.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/19.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/20.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/21.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/22.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/23.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/24.avif", width: 1181, height: 834 },
  { src: "/other-projects/Gaia_ebook/25.avif", width: 3542, height: 2504 },
  { src: "/other-projects/Gaia_ebook/26.avif", width: 3542, height: 2504 },
  { src: "/other-projects/Gaia_ebook/27.avif", width: 3542, height: 2504 },
  { src: "/other-projects/Gaia_ebook/28.avif", width: 3542, height: 2504 },
  { src: "/other-projects/Gaia_ebook/29.avif", width: 3542, height: 2504 },
] as const;

export function GaiaEbookProject() {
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

      <Reveal delay={80}>
        <Image
          src={HERO.src}
          alt={HERO.alt}
          width={HERO.width}
          height={HERO.height}
          priority
          sizes="100vw"
          className="h-auto w-full object-contain"
        />
      </Reveal>

      <main className="mx-auto w-full max-w-6xl px-5 pb-10 pt-14 sm:px-8 md:px-10 md:pb-12 md:pt-16">
        <div className="space-y-6 md:space-y-8">
          {EBOOK_SPREADS.map((spread, index) => (
            <Reveal key={spread.src} delay={120 + index * 40}>
              <Image
                src={spread.src}
                alt={`Gaia eBook spread ${index + 1}`}
                width={spread.width}
                height={spread.height}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1152px"
                className="h-auto w-full border-[0.5px] border-[#D9D9D9] object-contain"
              />
            </Reveal>
          ))}
        </div>
      </main>

      <ProjectOtherProjectsCarousel items={getOtherProjectPageCarouselItems("gaia-ebook")} />
      <BackToHomeSection />
    </>
  );
}
