import { InViewVideo } from "@/components/case-study/in-view-video";
import { Reveal } from "@/components/landing/reveal";
import { BackToHomeSection } from "@/components/layout/back-to-home-section";
import { ProjectOtherProjectsCarousel } from "@/components/projects/project-other-projects-carousel";
import { getOtherProjectPageCarouselItems } from "@/data/other-projects-carousel";
import { headlines } from "@/data/headlines";

const OVERVIEW =
  "FWIW is a rewards-based mobile experience where users complete surveys and track earnings in one place. I designed high-fidelity iOS screens across core journeys such as onboarding, survey participation, reward redemption, account history, and profile completion.";

// Poster paths are written out in full so scripts/optimize-images.mjs finds them.
const FLOWS = [
  {
    src: "/other-projects/FWIW/sign-up-loop.mp4",
    poster: "/other-projects/FWIW/sign-up-loop-poster.jpg",
    label: "Log in and complete profile",
  },
  {
    src: "/other-projects/FWIW/surveys-loop.mp4",
    poster: "/other-projects/FWIW/surveys-loop-poster.jpg",
    label: "Daily poll, hospitality survey and reward",
  },
  {
    src: "/other-projects/FWIW/rewards-loop.mp4",
    poster: "/other-projects/FWIW/rewards-loop-poster.jpg",
    label: "Rewards, survey history and account",
  },
] as const;

export function FwiwIOSProject() {
  return (
    <>
      <main className="mx-auto w-full max-w-6xl px-5 pb-10 pt-12 sm:px-8 md:px-10 md:pb-12 md:pt-16">
        <Reveal immediate as="section" className="max-w-3xl">
          <h1 className="text-[1.75rem] font-medium leading-[120%] tracking-tight text-balance sm:text-[2.5rem]">
            {headlines.fwiw}
          </h1>
          <p className="mt-6 text-base font-normal leading-7 text-foreground sm:text-lg sm:leading-8">
            {OVERVIEW}
          </p>
        </Reveal>

        <div className="mt-12 space-y-10 md:mt-14 md:space-y-14">
          {FLOWS.map((flow) => (
            <Reveal key={flow.src} delay={120}>
              <InViewVideo
                {...flow}
                width={1920}
                height={1080}
              />
            </Reveal>
          ))}
        </div>
      </main>

      <ProjectOtherProjectsCarousel
        items={getOtherProjectPageCarouselItems("fwiw-ios")}
      />
      <BackToHomeSection />
    </>
  );
}
