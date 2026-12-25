import Image from "next/image";
import { CountUp } from "@/components/case-study/count-up";
import { InViewVideo } from "@/components/case-study/in-view-video";
import {
  Divider,
  ImpactBox,
  MoreDetail,
  Prose,
  SectionHeading,
  StepImage,
  Wide,
} from "@/components/case-study/case-study-ui";
import { Reveal } from "@/components/landing/reveal";
import { BackToHomeSection } from "@/components/layout/back-to-home-section";
import { ProjectOtherProjectsCarousel } from "@/components/projects/project-other-projects-carousel";
import { getGaiaRecruitmentSiteCarouselItems } from "@/data/other-projects-carousel";

const FACTS = [
  { term: "Role", detail: "Senior Product Designer" },
  { term: "Timeline", detail: "April 2024 to September 2025" },
  {
    term: "Team",
    detail:
      "Managed the developers who built the product, and recruited, trained and mentored junior designers",
  },
];

const DASHBOARD_POINTS = [
  {
    title: "Results first",
    body: "Applications, cost per application and cost per hire sit at the top, with the best performing campaigns right below.",
  },
  {
    title: "Detail on request",
    body: "Each campaign opens on five key numbers. Eight more, from email open rate to social engagements, sit behind one button.",
  },
  {
    title: "Ask, don’t search",
    body: "With Talk with Gaia, people can say what they need, such as “show me all campaigns from last week”.",
  },
];

const WEBSITE_LAYOUTS = [
  {
    src: "/other-projects/Gaia_1_website/1.png",
    alt: "Gaia homepage on desktop and mobile, in front of the employer brand page",
  },
  {
    src: "/other-projects/Gaia_1_website/2.png",
    alt: "GaiaAttract product page and the hiring strategists page",
  },
  {
    src: "/other-projects/Gaia_1_website/3.png",
    alt: "Three mobile screens: the homepage, product benefits, and FAQs with the footer",
  },
] as const;

export function GaiaRecruitmentSiteProject() {
  return (
    <>
      <main className="mx-auto w-full max-w-4xl px-5 pb-16 pt-16 sm:px-8 md:px-10 md:pt-24">
        <article className="space-y-24 md:space-y-32">
          <Reveal immediate as="header" className="space-y-10">
            <h1 className="text-[1.75rem] font-medium leading-[120%] tracking-tight text-balance sm:text-[2.5rem]">
              Designing Gaia end to end; an{" "}
              <span className="whitespace-nowrap">AI-powered</span> recruitment
              platform, from SaaS dashboard to marketing website
            </h1>

            <p className="max-w-[38rem] text-lg leading-[160%] text-[#151515]/80">
              Gaia is a B2B SaaS startup that helps companies find candidates
              through social media and search. I owned the design of the
              platform, built a custom AI-powered sales demo tool, and designed
              and launched the marketing site.
            </p>

            <dl className="space-y-2 text-base leading-7">
              {FACTS.map(({ term, detail }) => (
                <div key={term}>
                  <dt className="inline font-bold">{term}: </dt>
                  <dd className="inline">{detail}</dd>
                </div>
              ))}
            </dl>

            <div>
              <p className="text-base font-bold">Business impact:</p>
              <div className="mt-2.5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <ImpactBox
                  value={<CountUp to={3} />}
                  label="Pilots signed in the first month with the AI sales demo tool"
                />
                <ImpactBox
                  value={
                    <CountUp from={63.6} to={14.2} decimals={1} suffix="%" />
                  }
                  label="Website bounce rate, down from 63.6%"
                />
              </div>
            </div>
          </Reveal>

          <Divider />

          <section className="space-y-10 md:space-y-12">
            <Reveal className="space-y-6">
              <SectionHeading>The SaaS dashboard</SectionHeading>
              <Prose>
                <p className="max-w-[38rem]">
                  The dashboard brings every recruitment campaign into one
                  place: what is live, how it is performing, and what each
                  application and hire costs.
                </p>
              </Prose>
            </Reveal>

            <Reveal>
              <Wide>
                <InViewVideo
                  src="/other-projects/Gaia/dashboard-loop.mp4"
                  poster="/other-projects/Gaia/dashboard-loop-poster.jpg"
                  label="Asking Gaia for campaigns, launching a new one, and reading its results"
                  width={1920}
                  height={1080}
                />
              </Wide>
            </Reveal>

            <Reveal className="grid gap-10 md:grid-cols-3 md:gap-8">
              {DASHBOARD_POINTS.map(({ title, body }) => (
                <div key={title}>
                  <h3 className="text-lg font-medium tracking-tight">
                    {title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-[#151515]/80">
                    {body}
                  </p>
                </div>
              ))}
            </Reveal>

            <Reveal>
              <Wide>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <StepImage
                  src="/other-projects/Gaia/dashboard.png"
                  alt="Gaia dashboard with eight headline numbers, Talk with Gaia, and a table of top campaigns"
                  caption="Dashboard"
                  width={1921}
                  height={1475}
                />
                <StepImage
                  src="/other-projects/Gaia/campaign-metrics.png"
                  alt="Campaign page for a software engineer role, with all metrics open above the campaign details"
                  caption="Campaign page with all metrics open"
                  width={1924}
                  height={1472}
                />
                </div>
              </Wide>
            </Reveal>
          </section>

          <Reveal>
            <section className="space-y-6">
              <SectionHeading>The sales demo tool</SectionHeading>
              <Prose>
                <p className="max-w-[38rem]">
                  I built a custom AI-powered tool for sales demos. Three pilots
                  were signed within the first month.
                </p>
              </Prose>
            </section>
          </Reveal>

          <section className="space-y-10 md:space-y-12">
            <Reveal className="space-y-6">
              <SectionHeading>The marketing website</SectionHeading>
              <Prose>
                <p className="max-w-[38rem]">
                  I designed and launched the site for desktop and mobile, with
                  separate pages for talent acquisition, employer brand teams
                  and hiring strategists.
                </p>
                <p className="max-w-[38rem]">
                  I then optimised it for search and AI answers (SEO and AEO),
                  and used A/B tests to bring the bounce rate down from 63.6% to
                  14.2%.
                </p>
              </Prose>
            </Reveal>

            <Reveal>
              <Wide>
                <InViewVideo
                  src="/other-projects/Gaia/website-loop.mp4"
                  poster="/other-projects/Gaia/website-loop-poster.jpg"
                  label="The website on desktop, then on mobile"
                  width={1920}
                  height={1080}
                />
              </Wide>
            </Reveal>

            <Reveal>
              <Wide>
                <MoreDetail summary="See the page layouts">
                  <div className="space-y-10">
                    {WEBSITE_LAYOUTS.map(({ src, alt }) => (
                      <Image
                        key={src}
                        src={src}
                        alt={alt}
                        width={4720}
                        height={3056}
                        sizes="(max-width: 1152px) 100vw, 1152px"
                        className="h-auto w-full"
                      />
                    ))}
                  </div>
                </MoreDetail>
              </Wide>
            </Reveal>
          </section>
        </article>
      </main>

      <ProjectOtherProjectsCarousel items={getGaiaRecruitmentSiteCarouselItems()} />
      <BackToHomeSection />
    </>
  );
}
