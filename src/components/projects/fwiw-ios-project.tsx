import Image from "next/image";
import { Reveal } from "@/components/landing/reveal";
import { BackToHomeSection } from "@/components/layout/back-to-home-section";
import { ProjectOtherProjectsCarousel } from "@/components/projects/project-other-projects-carousel";
import { getOtherProjectPageCarouselItems } from "@/data/other-projects-carousel";

const OVERVIEW =
  "FWIW is a rewards-based mobile experience where users complete surveys and track earnings in one place. I designed high-fidelity iOS screens across core journeys such as onboarding, survey participation, reward redemption, account history, and profile completion.";

type FwiwScreen = {
  label: string;
  src: string;
  width: number;
  height: number;
  alt: string;
};

const TOP_ROW: FwiwScreen[] = [
  {
    label: "Log in",
    src: "/other-projects/FWIW/1-log-in.avif",
    width: 1000,
    height: 2026,
    alt: "FWIW login screen",
  },
  {
    label: "Complete profile",
    src: "/other-projects/FWIW/2-complete-profile.avif",
    width: 1000,
    height: 2026,
    alt: "FWIW complete profile screen",
  },
  {
    label: "Surveys",
    src: "/other-projects/FWIW/3-surveys.avif",
    width: 1000,
    height: 2026,
    alt: "FWIW surveys listing screen",
  },
  {
    label: "Daily poll",
    src: "/other-projects/FWIW/4-daily-poll.avif",
    width: 999,
    height: 2023,
    alt: "FWIW daily poll survey screen",
  },
  {
    label: "Hospitality survey",
    src: "/other-projects/FWIW/5-hospitality-survey.avif",
    width: 1000,
    height: 2026,
    alt: "FWIW hospitality survey detail screen",
  },
];

const BOTTOM_ROW: FwiwScreen[] = [
  {
    label: "Survey screen",
    src: "/other-projects/FWIW/6-survey-screen.avif",
    width: 1000,
    height: 2026,
    alt: "FWIW survey completion screen",
  },
  {
    label: "Reward",
    src: "/other-projects/FWIW/7-rewards.avif",
    width: 1000,
    height: 2026,
    alt: "FWIW rewards redemption screen",
  },
  {
    label: "Account",
    src: "/other-projects/FWIW/8-account.avif",
    width: 1000,
    height: 2026,
    alt: "FWIW account settings screen",
  },
  {
    label: "Survey history",
    src: "/other-projects/FWIW/9-survey-history.avif",
    width: 1000,
    height: 2026,
    alt: "FWIW survey history screen",
  },
];

function ScreenCard({ label, src, alt, width, height }: FwiwScreen) {
  return (
    <div className="min-w-0 w-full max-w-none text-left">
      <div className="flex w-full flex-col items-start justify-start">
        <p className="m-0 mb-3 w-full pl-[10px] text-left text-[11px] leading-4 text-white/60 sm:pl-[12px] sm:text-xs">
          {label}
        </p>
        <div className="w-full">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="(max-width: 640px) 42vw, (max-width: 1024px) 28vw, 208px"
            className="block h-auto w-full max-w-none"
          />
        </div>
      </div>
    </div>
  );
}

export function FwiwIOSProject() {
  return (
    <>
      <main className="mx-auto w-full max-w-6xl px-5 pb-10 pt-12 sm:px-8 md:px-10 md:pb-12 md:pt-16">
        <Reveal immediate as="section" className="max-w-3xl">
          <h1 className="text-3xl font-medium leading-tight tracking-tight text-foreground sm:text-4xl">
            Project overview
          </h1>
          <p className="mt-6 text-base font-normal leading-7 text-foreground sm:text-lg sm:leading-8">
            {OVERVIEW}
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-12 md:mt-14">
          <section className="space-y-10 md:space-y-12">
            <div className="grid grid-cols-2 items-start justify-items-start gap-4 lg:hidden">
              {[...TOP_ROW, ...BOTTOM_ROW].map((screen) => (
                <ScreenCard key={screen.src} {...screen} />
              ))}
            </div>

            <div className="hidden lg:grid lg:grid-cols-5 lg:items-start lg:justify-items-start lg:gap-4">
              {TOP_ROW.map((screen) => (
                <ScreenCard key={screen.src} {...screen} />
              ))}
            </div>

            <div className="hidden lg:grid lg:grid-cols-5 lg:items-start lg:justify-items-start lg:gap-4">
              {BOTTOM_ROW.map((screen) => (
                <ScreenCard key={screen.src} {...screen} />
              ))}
              <div aria-hidden />
            </div>
          </section>
        </Reveal>
      </main>

      <ProjectOtherProjectsCarousel
        items={getOtherProjectPageCarouselItems("fwiw-ios")}
      />
      <BackToHomeSection />
    </>
  );
}
