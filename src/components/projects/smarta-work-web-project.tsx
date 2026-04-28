import Image from "next/image";
import { Reveal } from "@/components/landing/reveal";
import { BackToHomeSection } from "@/components/layout/back-to-home-section";
import { ProjectOtherProjectsCarousel } from "@/components/projects/project-other-projects-carousel";
import { getOtherProjectPageCarouselItems } from "@/data/other-projects-carousel";

const OVERVIEW =
  "Smarta Work is a freelance marketplace web platform designed to help clients post roles quickly and help freelancers discover, apply, and manage opportunities with less friction. I designed the key end-to-end flows, from account setup and job posting to applications and messaging.";

const COVER = {
  src: "/other-projects/Smarta_Work/smarta-work-cover.avif",
  alt: "Smarta Work dashboard and platform overview screens",
  width: 5760,
  height: 2880,
} as const;

const SHOWCASE_IMAGES = [
  {
    title: "Landing page",
    src: "/other-projects/Smarta_Work/landing-page.avif",
    alt: "Smarta Work landing page design",
    width: 5028,
    height: 3258,
  },
  {
    title: "Client - Job posting",
    src: "/other-projects/Smarta_Work/client-job-posting.avif",
    alt: "Client job posting workflow screens",
    width: 5028,
    height: 3258,
  },
  {
    title: "Freelancer profile setup",
    src: "/other-projects/Smarta_Work/freelancer-profile-set-up.avif",
    alt: "Freelancer profile setup and onboarding screens",
    width: 5028,
    height: 6061,
  },
  {
    title: "Freelancer - Job application",
    src: "/other-projects/Smarta_Work/freelancer-job-application.avif",
    alt: "Freelancer job application flow screens",
    width: 5028,
    height: 3258,
  },
  {
    title: "Messages",
    src: "/other-projects/Smarta_Work/messages.avif",
    alt: "Client and freelancer messaging interface",
    width: 5028,
    height: 3258,
  },
] as const;

function VideoFigure({ title, src }: { title: string; src: string }) {
  return (
    <figure className="flex flex-col items-center gap-4 text-center text-[#5f5f5f]">
      <figcaption className="text-xs italic leading-[150%]">{title}</figcaption>
      <div
        className="w-full overflow-clip rounded-2xl bg-[#e5e5e3]"
        style={{
          aspectRatio: "2 / 1",
          border: "0.5px solid #c5deea",
          boxShadow: "2px 0 17px -3px rgba(0, 0, 0, 0.14)",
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

export function SmartaWorkWebProject() {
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
          <section>
            <VideoFigure
              title="Account creation and job posting prototype"
              src="/other-projects/Smarta_Work/account-creation-and-job-post-v2.mov"
            />
          </section>
        </Reveal>

        <div className="mt-16 space-y-14 md:mt-20 md:space-y-20">
          {SHOWCASE_IMAGES.map((asset, index) => (
            <Reveal key={asset.src} delay={180 + index * 50}>
              <section>
                <h2 className="mb-5 text-xl font-medium tracking-tight text-[#151515] sm:text-2xl">
                  {asset.title}
                </h2>
                <Image
                  src={asset.src}
                  alt={asset.alt}
                  width={asset.width}
                  height={asset.height}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1152px"
                  className="h-auto w-full object-contain"
                />
              </section>
            </Reveal>
          ))}
        </div>
      </main>

      <ProjectOtherProjectsCarousel
        items={getOtherProjectPageCarouselItems("smarta-work-web")}
      />
      <BackToHomeSection />
    </>
  );
}
