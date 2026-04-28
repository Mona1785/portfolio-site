import { SmoothScroll } from "@/components/landing/smooth-scroll";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Reveal } from "@/components/landing/reveal";
import { BackToHomeSection } from "@/components/layout/back-to-home-section";
import { ProjectOtherProjectsCarousel } from "@/components/projects/project-other-projects-carousel";
import { getOtherProjectPageCarouselItems } from "@/data/other-projects-carousel";

const OVERVIEW =
  "I designed and built my portfolio website from the ground up to have full control over the experience, content, and future updates. Starting in Figma, I translated the designs into a responsive coded site using Cursor, focusing on clean layouts, reusable components, and a polished front-end experience that reflects both my design craft and development skills.";

export default function PortfolioSideProjectPage() {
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
          <p className="mt-6 text-base leading-7 text-[#151515]">
            <span className="font-bold">Stack:</span> Figma, Cursor, Next.js,
            Tailwind, GitHub, Vercel
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-10 md:mt-12">
          <div className="overflow-hidden rounded-2xl bg-[#e5e5e3]">
            <video
              src="/side_projects/portfolio_site/portfolio_video.mov"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="h-auto w-full object-cover"
            />
          </div>
        </Reveal>
      </main>

      <ProjectOtherProjectsCarousel
        items={getOtherProjectPageCarouselItems("")}
      />
      <BackToHomeSection />

      <SiteFooter />
    </div>
  );
}
