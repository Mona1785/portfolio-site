import Image from "next/image";
import { Reveal } from "@/components/landing/reveal";
import { BackToHomeSection } from "@/components/layout/back-to-home-section";
import { ProjectOtherProjectsCarousel } from "@/components/projects/project-other-projects-carousel";
import { getOtherProjectPageCarouselItems } from "@/data/other-projects-carousel";

const OVERVIEW =
  "Freak Fast is a food delivery app for iOS focused on making ordering feel quick, clear, and intuitive. I designed and prototyped both the customer journey, from searching for food to checkout and rating, and the rider journey for picking up and delivering orders. I also delivered high-fidelity screens and a style guide with reusable components.";

const COVER = {
  src: "/other-projects/Freakn_Fast/freakfast-cover.avif",
  alt: "Freakn Fast iOS food delivery mockups",
  width: 5760,
  height: 4096,
} as const;

const PROCESS_ASSETS = [
  {
    title: "Pencil wireframes",
    src: "/other-projects/Freakn_Fast/pencil-wireframes.avif",
    alt: "Early hand-drawn wireframe explorations for the app flow",
    width: 5760,
    height: 2312,
  },
  {
    title: "Style guide & components",
    src: "/other-projects/Freakn_Fast/style-guide-and-components.avif",
    alt: "Style guide and reusable UI component system",
    width: 5035,
    height: 14548,
  },
  {
    title: "High-fidelity screens ready for dev hand-off",
    src: "/other-projects/Freakn_Fast/high-fidelity-screens-ready-for-dev-hand-off.avif",
    alt: "High-fidelity screen set prepared for developer handoff",
    width: 4721,
    height: 1791,
  },
  {
    title: "Sign Up screens",
    src: "/other-projects/Freakn_Fast/sign-up-screens-v2.avif",
    alt: "Sign up and onboarding screen sequence",
    width: 4711,
    height: 2253,
  },
  {
    title: "Password reset screens",
    src: "/other-projects/Freakn_Fast/password-reset-screens.avif",
    alt: "Password reset user flow screens",
    width: 3521,
    height: 2312,
  },
  {
    title: "Checkout process",
    src: "/other-projects/Freakn_Fast/checkout-process-v4.avif",
    alt: "Detailed checkout process screen flow",
    width: 4716,
    height: 2368,
  },
  {
    title: "Rider - Delivering order",
    src: "/other-projects/Freakn_Fast/rider-delivering-order.avif",
    alt: "Rider delivery status and route screens",
    width: 4723,
    height: 1606,
  },
  {
    title: "Customer - Tracking order",
    src: "/other-projects/Freakn_Fast/customer-tracking-order.avif",
    alt: "Customer order tracking screens",
    width: 4720,
    height: 2861,
  },
  {
    title: "Other screens",
    src: "/other-projects/Freakn_Fast/other-screens.avif",
    alt: "Additional app screens including settings and utility views",
    width: 4723,
    height: 1378,
  },
] as const;

const PROTOTYPE_VIDEOS = [
  {
    title: "Customer flow prototype",
    src: "/other-projects/Freakn_Fast/Customer_flow_prototype.mp4",
  },
  {
    title: "Rider flow prototype",
    src: "/other-projects/Freakn_Fast/Rider_flow_prototype.mp4",
  },
] as const;

function VideoFigure({ title, src }: { title: string; src: string }) {
  return (
    <figure className="flex flex-col items-center gap-4 text-center text-white/60">
      <figcaption className="text-xs italic leading-[150%]">{title}</figcaption>
      <div
        className="w-full overflow-clip rounded-2xl bg-white/5"
        style={{
          aspectRatio: "2 / 1",
          border: "1px solid rgb(255 255 255 / 0.14)",
        }}
      >
        <video
          src={src}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        />
      </div>
    </figure>
  );
}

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
        <Reveal delay={120}>
          <section className="space-y-14">
            {PROTOTYPE_VIDEOS.map((video) => (
              <VideoFigure key={video.src} title={video.title} src={video.src} />
            ))}
          </section>
        </Reveal>

        <div className="mt-16 md:mt-20">
          <Reveal delay={200}>
            <h2 className="mb-5 text-xl font-medium tracking-tight text-foreground sm:text-2xl">
              Pencil wireframes
            </h2>
          </Reveal>
        </div>
      </main>

      <Reveal delay={240}>
        <Image
          src="/other-projects/Freakn_Fast/pencil-wireframes.avif"
          alt="Early hand-drawn wireframe explorations for the app flow"
          width={5760}
          height={2312}
          sizes="100vw"
          className="h-auto w-full bg-[#f5f5f7] object-contain"
        />
      </Reveal>

      <main className="mx-auto w-full max-w-6xl px-5 pb-10 pt-14 sm:px-8 md:px-10 md:pb-12 md:pt-16">
        <div className="space-y-14 md:space-y-20">
          {PROCESS_ASSETS.filter((asset) => asset.title !== "Pencil wireframes").map((asset, index) => (
            <Reveal key={asset.src} delay={280 + index * 50}>
              <section>
                <h2
                  className={`text-xl font-medium tracking-tight text-foreground sm:text-2xl ${
                    asset.title === "Style guide & components"
                      ? "mb-10 md:mb-12"
                      : "mb-5"
                  }`}
                >
                  {asset.title}
                </h2>
                <Image
                  src={asset.src}
                  alt={asset.alt}
                  width={asset.width}
                  height={asset.height}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1152px"
                  className={`h-auto w-full object-contain ${
                    asset.title === "Style guide & components"
                      ? "paper p-5 sm:p-10"
                      : ""
                  }`}
                />
              </section>
            </Reveal>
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
