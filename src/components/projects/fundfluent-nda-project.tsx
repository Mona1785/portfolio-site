import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/landing/reveal";
import { BackToHomeSection } from "@/components/layout/back-to-home-section";
import { ProjectOtherProjectsCarousel } from "@/components/projects/project-other-projects-carousel";
import { getOtherProjectPageCarouselItems } from "@/data/other-projects-carousel";

const OVERVIEW =
  "FundFluent is a funding platform that helps businesses discover verified grants, loans, and startup programmes, manage applications in a team workspace, and organise documents in a secure data vault. Under NDA, I designed key product experiences across funding discovery, filtering, application workflows, and document management.";

const LINKEDIN_RECOMMENDATION_URL =
  "https://www.linkedin.com/in/mominarehman/details/recommendations/?detailScreenTabIndex=0#:~:text=Jenny%20Au,B2B%20fintech%20startup.";

export function FundfluentNdaProject() {
  return (
    <>
      <main className="mx-auto w-full max-w-6xl px-5 pb-12 pt-12 sm:px-8 md:px-10 md:pb-16 md:pt-16">
        <Reveal immediate as="section" className="max-w-3xl">
          <h1 className="text-3xl font-medium leading-tight tracking-tight text-[#151515] sm:text-4xl">
            Project overview
          </h1>
          <p className="mt-6 text-base font-normal leading-7 text-[#151515] sm:text-lg sm:leading-8">
            {OVERVIEW}
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-10 md:mt-12">
          <Image
            src="/other-projects/Fund_Fluent/fund-fluent-image.avif"
            alt="FundFluent dashboard and funding workspace"
            width={4722}
            height={2857}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1152px"
            className="h-auto w-full object-contain"
          />
        </Reveal>

        <Reveal delay={140} className="mt-14 md:mt-16">
          <section className="max-w-4xl">
            <h2 className="text-[2rem] leading-[1.2] font-normal text-[#151515]">
              Testimonial
            </h2>

            <div className="mt-6 flex items-start gap-4 sm:gap-5">
              <Image
                src="/other-projects/Fund_Fluent/jenny-au.avif"
                alt="Jenny Au"
                width={240}
                height={240}
                className="h-16 w-16 shrink-0 rounded-full object-cover sm:h-[4.5rem] sm:w-[4.5rem]"
              />
              <div className="min-w-0 pt-0.5">
                <p className="text-lg font-bold leading-tight text-[#151515] sm:text-xl">
                  Jenny Au
                </p>
                <p className="mt-0.5 text-sm font-normal leading-snug text-[#5f5f5f] sm:text-base">
                  Founder &amp; CEO at FundFluent
                </p>
              </div>
            </div>

            <blockquote className="m-0 mt-8 max-w-none text-left text-base leading-[1.65] font-normal italic text-[#151515] sm:text-lg sm:leading-[1.6]">
              <p>
                &ldquo;I had the pleasure of working with Momina on our B2B fintech
                platform&apos;s UI/UX design during the early stages. Her impact was
                beyond what I imagined. Momina&apos;s work ethic is unmatched. She took
                the time to understand the core problems we wanted to solve, going
                above and beyond the project brief. Her thought-provoking questions
                and genuine interest in the problem, not just the solution, were
                truly appreciated.
              </p>
              <p className="mt-5 sm:mt-6">
                What sets Momina apart is her practical approach. She considers the
                feasibility and viability constraints, making her designs effective
                within our development pipeline. She&apos;s open-minded and collaborative,
                always ready to adapt and make the design work. Most importantly,
                Momina is customer-centric. Her direct communication and
                customer-focused mindset ensure that our product meets their needs.
                I&apos;m grateful for her contributions and look forward to continuing our
                work together. I highly recommend Momina for any UI/UX design
                projects. Her dedication and talent have been instrumental in
                shaping our B2B fintech startup.&rdquo;
              </p>
            </blockquote>

            <Link
              href={LINKEDIN_RECOMMENDATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 text-lg font-medium text-[#1A25C5] transition-colors hover:text-[#2434ff]"
            >
              Read on LinkedIn
              <span
                aria-hidden="true"
                className="inline-block h-4 w-4 bg-current"
                style={{
                  WebkitMaskImage: "url(/icons/chevron-up.svg)",
                  maskImage: "url(/icons/chevron-up.svg)",
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                  WebkitMaskPosition: "center",
                  maskPosition: "center",
                  WebkitMaskSize: "contain",
                  maskSize: "contain",
                  transform: "rotate(45deg)",
                }}
              />
            </Link>
          </section>
        </Reveal>
      </main>

      <ProjectOtherProjectsCarousel
        items={getOtherProjectPageCarouselItems("fundfluent-nda")}
      />
      <BackToHomeSection />
    </>
  );
}
