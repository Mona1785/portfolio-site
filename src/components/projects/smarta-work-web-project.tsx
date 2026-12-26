import { InViewVideo } from "@/components/case-study/in-view-video";
import { Reveal } from "@/components/landing/reveal";
import { BackToHomeSection } from "@/components/layout/back-to-home-section";
import { ProjectOtherProjectsCarousel } from "@/components/projects/project-other-projects-carousel";
import { getOtherProjectPageCarouselItems } from "@/data/other-projects-carousel";
import { headlines } from "@/data/headlines";

const OVERVIEW =
  "Smarta Work is a freelance marketplace web platform designed to help clients post roles quickly and help freelancers discover, apply, and manage opportunities with less friction. I designed the key end-to-end flows, from account setup and job posting to applications and messaging.";

const SHOWCASE_VIDEOS = [
  {
    title: "Landing page",
    src: "/other-projects/Smarta_Work/landing-loop.mp4",
    poster: "/other-projects/Smarta_Work/landing-loop-poster.jpg",
    label: "Browsing the service categories and getting started",
  },
  {
    title: "Client – Account creation",
    src: "/other-projects/Smarta_Work/account-loop.mp4",
    poster: "/other-projects/Smarta_Work/account-loop-poster.jpg",
    label: "Signing up as a client, then going straight to a job post",
  },
  {
    title: "Client – Job posting",
    src: "/other-projects/Smarta_Work/job-posting-loop.mp4",
    poster: "/other-projects/Smarta_Work/job-posting-loop-poster.jpg",
    label: "Naming a job, choosing a category, then reviewing and posting it",
  },
  {
    title: "Freelancer profile setup",
    src: "/other-projects/Smarta_Work/profile-loop.mp4",
    poster: "/other-projects/Smarta_Work/profile-loop-poster.jpg",
    label: "Working through the 11 steps of a freelancer profile",
  },
  {
    title: "Freelancer – Job application",
    src: "/other-projects/Smarta_Work/application-loop.mp4",
    poster: "/other-projects/Smarta_Work/application-loop-poster.jpg",
    label: "Writing a proposal and setting a bid",
  },
  {
    title: "Messages",
    src: "/other-projects/Smarta_Work/messages-loop.mp4",
    poster: "/other-projects/Smarta_Work/messages-loop-poster.jpg",
    label: "A client and freelancer chatting and sharing a file",
  },
] as const;

export function SmartaWorkWebProject() {
  return (
    <>
      <main className="mx-auto w-full max-w-6xl px-5 pb-10 pt-12 sm:px-8 md:px-10 md:pb-12 md:pt-16">
        <Reveal immediate as="section" className="max-w-3xl">
          <h1 className="text-[1.75rem] font-medium leading-[120%] tracking-tight text-balance sm:text-[2.5rem]">
            {headlines.smartaWork}
          </h1>
          <p className="mt-6 text-base font-normal leading-7 text-foreground sm:text-lg sm:leading-8">
            {OVERVIEW}
          </p>
        </Reveal>

        <div className="mt-14 space-y-14 md:mt-20 md:space-y-20">
          {SHOWCASE_VIDEOS.map(({ title, src, poster, label }) => (
            <Reveal key={src}>
              <section>
                <h2 className="mb-5 text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                  {title}
                </h2>
                <InViewVideo
                  src={src}
                  poster={poster}
                  label={label}
                  width={1920}
                  height={1080}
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
