import Image from "next/image";
import { InViewVideo } from "@/components/case-study/in-view-video";
import { PictureBands } from "@/components/case-study/picture-bands";
import { ScreenRow } from "@/components/case-study/screen-row";
import { Reveal } from "@/components/landing/reveal";
import { BackToHomeSection } from "@/components/layout/back-to-home-section";
import { ProjectOtherProjectsCarousel } from "@/components/projects/project-other-projects-carousel";
import { getOtherProjectPageCarouselItems } from "@/data/other-projects-carousel";

const OVERVIEW =
  "Freakn Fast is a food delivery app for iOS focused on making ordering feel quick, clear, and intuitive. I designed and prototyped both the customer journey, from searching for food to checkout and rating, and the rider journey for picking up and delivering orders. I also delivered high-fidelity screens and a style guide with reusable components.";

const COVER = {
  src: "/other-projects/Freakn_Fast/freakfast-cover.avif",
  alt: "Freakn Fast iOS food delivery mockups",
  width: 5760,
  height: 4096,
} as const;

const PROTOTYPE_VIDEOS = [
  {
    label: "Customer flow prototype",
    src: "/other-projects/Freakn_Fast/customer-flow-loop.mp4",
    poster: "/other-projects/Freakn_Fast/customer-flow-loop-poster.jpg",
  },
  {
    label: "Rider flow prototype",
    src: "/other-projects/Freakn_Fast/rider-flow-loop.mp4",
    poster: "/other-projects/Freakn_Fast/rider-flow-loop-poster.jpg",
  },
] as const;

/** `cuts` sit in the gaps between screens, so each screen can arrive by itself. */
const SCREEN_ROWS = [
  {
    title: "High-fidelity screens ready for dev hand-off",
    src: "/other-projects/Freakn_Fast/high-fidelity-screens-ready-for-dev-hand-off.avif",
    alt: "High-fidelity screen set prepared for developer handoff",
    width: 4721,
    height: 1791,
    cuts: [898, 1870, 2844, 3818],
  },
  {
    title: "Sign Up screens",
    src: "/other-projects/Freakn_Fast/sign-up-screens-v2.avif",
    alt: "Sign up and onboarding screen sequence",
    width: 4711,
    height: 2253,
    cuts: [1131, 2354, 3575],
  },
  {
    title: "Password reset screens",
    src: "/other-projects/Freakn_Fast/password-reset-screens.avif",
    alt: "Password reset user flow screens",
    width: 3521,
    height: 2312,
    cuts: [1147, 2371],
  },
  {
    title: "Checkout process",
    src: "/other-projects/Freakn_Fast/checkout-process-v4.avif",
    alt: "Detailed checkout process screen flow",
    width: 4716,
    height: 2368,
    cuts: [915, 1876, 2836, 3798],
  },
  {
    title: "Rider - Delivering order",
    src: "/other-projects/Freakn_Fast/rider-delivering-order.avif",
    alt: "Rider delivery status and route screens",
    width: 4723,
    height: 1606,
    cuts: [766, 1562, 2356, 3153, 3950],
  },
  {
    title: "Customer - Tracking order",
    src: "/other-projects/Freakn_Fast/customer-tracking-order.avif",
    alt: "Customer order tracking screens",
    width: 4720,
    height: 2861,
    cuts: [1134, 2358, 3582],
  },
  {
    title: "Other screens",
    src: "/other-projects/Freakn_Fast/other-screens.avif",
    alt: "Additional app screens including settings and utility views",
    width: 4723,
    height: 1378,
    cuts: [656, 1335, 2016, 2696, 3378, 4060],
  },
];

/** Typography, font sizes, colors, icons, then two bands of components. */
const STYLE_GUIDE_BANDS = [
  { end: 2532 },
  { end: 5782 },
  { end: 6454 },
  { end: 7900, cuts: [875, 1698, 2521, 3344] },
  { end: 8694 },
  { end: 9244, cuts: [530, 1184, 1850, 2517, 3175, 3789, 4455] },
  { end: 12660 },
  { end: 14548 },
];

const HEADING = "text-xl font-medium tracking-tight text-foreground sm:text-2xl";

export function FreaknFastIOSProject() {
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
      </main>

      <Reveal delay={80}>
        <Image
          src={COVER.src}
          alt={COVER.alt}
          width={COVER.width}
          height={COVER.height}
          priority
          sizes="100vw"
          className="h-auto w-full object-contain"
        />
      </Reveal>

      <main className="mx-auto w-full max-w-6xl px-5 pb-10 pt-14 sm:px-8 md:px-10 md:pb-12 md:pt-16">
        <section className="space-y-14">
          {PROTOTYPE_VIDEOS.map((video) => (
            <Reveal key={video.src}>
              <InViewVideo {...video} width={1920} height={1080} />
            </Reveal>
          ))}
        </section>

        <Reveal className="mt-16 md:mt-20">
          <h2 className={HEADING}>Pencil wireframes</h2>
        </Reveal>
      </main>

      <div className="overflow-hidden bg-[#f5f5f7] px-5 sm:px-0">
        <ScreenRow
          src="/other-projects/Freakn_Fast/pencil-wireframes.avif"
          alt="Early hand-drawn wireframe explorations for the app flow"
          width={5760}
          height={2312}
          cuts={[1314, 2112, 3424]}
          caption="Pencil wireframes"
          captionHidden
        />
      </div>

      <main className="mx-auto w-full max-w-6xl px-5 pb-10 pt-14 sm:px-8 md:px-10 md:pb-12 md:pt-16">
        <div className="space-y-14 md:space-y-20">
          <section>
            <Reveal className="mb-10 md:mb-12">
              <h2 className={HEADING}>Style guide & components</h2>
            </Reveal>
            <PictureBands
              src="/other-projects/Freakn_Fast/style-guide-and-components.avif"
              alt="Style guide and reusable UI component system"
              width={5035}
              height={14548}
              bands={STYLE_GUIDE_BANDS}
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="paper p-5 sm:p-10"
            />
          </section>

          {SCREEN_ROWS.map(({ title, ...row }) => (
            <section key={title}>
              <Reveal className="mb-5">
                <h2 className={HEADING}>{title}</h2>
              </Reveal>
              <ScreenRow {...row} caption={title} captionHidden />
            </section>
          ))}
        </div>
      </main>

      <ProjectOtherProjectsCarousel
        items={getOtherProjectPageCarouselItems("freakn-fast-ios")}
      />
      <BackToHomeSection />
    </>
  );
}
