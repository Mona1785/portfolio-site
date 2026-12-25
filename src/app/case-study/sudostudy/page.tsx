import Image from "next/image";
import type { Metadata } from "next";
import React from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { SmoothScroll } from "@/components/landing/smooth-scroll";
import { Reveal } from "@/components/landing/reveal";
import { CaseStudyOtherProjectsEnd } from "@/components/case-study/case-study-other-projects-end";
import { InstantScrollTop } from "@/components/case-study/instant-scroll-top";
import { BeforeAfter } from "@/components/case-study/before-after";
import { CountUp } from "@/components/case-study/count-up";
import { FigmaBoard } from "@/components/case-study/figma-board";
import { InViewVideo } from "@/components/case-study/in-view-video";
import { LitLines } from "@/components/case-study/lit-lines";
import {
  CaseQuote,
  ImpactBox,
  MoreDetail,
  SectionHeading,
  StepImage,
  Wide,
} from "@/components/case-study/case-study-ui";

export const metadata: Metadata = {
  title: "Redesigning SudoStudy | UX Case Study",
  description:
    "A UX case study on redesigning SudoStudy, an AI-powered ed-tech platform, to help students study smarter.",
};

const quotes = [
  {
    text: "…it’s hard to figure out which topics I should focus on",
    attribution: "Pugh, 16 years old, O Levels",
  },
  {
    text: "I don’t know where to start next.",
    attribution: "Cole, 17 years old, A Levels",
  },
  {
    text: "…I prefer external feedback to gauge progress",
    attribution: "Grace, 16 years old, O Levels",
  },
];

function Bet({
  number,
  title,
  problem,
  changes,
  tradeOff,
  result,
  resultLabel,
  children,
}: {
  number: number;
  title: string;
  problem: string;
  changes: string[];
  tradeOff: string;
  result: React.ReactNode;
  resultLabel: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <Reveal>
        <div
          aria-hidden="true"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 text-[1.25rem] font-medium"
        >
          {number}
        </div>
        <h2 className="mt-4 text-3xl font-medium leading-[115%] tracking-tight text-balance sm:text-4xl">
          {title}
        </h2>
        <p className="mt-5 max-w-[38rem] text-lg leading-[160%] text-white/75">
          {problem}
        </p>
      </Reveal>

      <div className="mt-10 space-y-12 md:mt-12">
        {React.Children.map(children, (visual) => (
          <Reveal>
            <Wide>{visual}</Wide>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-12 grid gap-10 md:grid-cols-2 md:gap-12">
        <div>
          <h3 className="text-base font-bold">What changed</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-white/75 marker:text-white/40">
            {changes.map((change) => (
              <li key={change}>{change}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[2.75rem] font-bold leading-none">{result}</p>
          <p className="mt-4 text-base leading-7 text-white/75">
            {resultLabel}
          </p>
          <p className="mt-6 text-base leading-7 text-white/75">
            <span className="font-bold text-foreground">Trade-off: </span>
            {tradeOff}
          </p>
        </div>
      </Reveal>
    </section>
  );
}

function CtaCard({
  caption,
  src,
  alt,
}: {
  caption: string;
  src: string;
  alt: string;
}) {
  return (
    <figure>
      <figcaption className="text-xs italic leading-[150%] text-white/60">
        {caption}
      </figcaption>
      <Image
        src={src}
        unoptimized
        alt={alt}
        width={825}
        height={173}
        className="mt-2 h-auto w-full"
      />
    </figure>
  );
}

export default async function SudoStudyCaseStudy({
  searchParams,
}: {
  searchParams?: Promise<{ from?: string | string[] }>;
}) {
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const from = Array.isArray(resolvedSearchParams?.from)
    ? resolvedSearchParams?.from[0]
    : resolvedSearchParams?.from;
  const disableReveal = from === "other-case-studies";

  return (
    <div
      id="top"
      className="page-backdrop"
      data-disable-reveal={disableReveal ? "true" : undefined}
    >
      <InstantScrollTop />
      <SmoothScroll />
      <SiteHeader />

      <Reveal immediate>
        <div className="w-full bg-[#d9d9d9]">
          <Image
            src="/case-studies/sudostudy/hero.png"
            alt="SudoStudy physics dashboard on an iPad"
            width={9600}
            height={2728}
            priority
            quality={90}
            sizes="100vw"
            className="h-auto w-full"
          />
        </div>
      </Reveal>

      <main className="mx-auto w-full max-w-4xl px-5 pb-16 pt-16 sm:px-8 md:px-10 md:pt-24">
        <article>
          <Reveal immediate delay={150} as="header">
            <h1 className="text-[1.75rem] font-medium leading-[120%] tracking-tight text-balance sm:text-[2.5rem]">
              Redesigning SudoStudy; an AI-powered{" "}
              <span className="whitespace-nowrap">Ed-tech</span> platform, to
              help students study smarter
            </h1>
            <p className="mt-6 max-w-[38rem] text-lg leading-[160%] text-white/75">
              I led end-to-end design as Senior Product Designer, from research
              to developer handoff, with the founder, PMs and a small dev team.
              6 months, then ongoing product consulting.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <ImpactBox
                value={<CountUp to={70.9} decimals={1} prefix="+" suffix="%" />}
                label={
                  <>
                    Weekly active users
                    <br />
                    (from 1,280 to 2,187)
                  </>
                }
              />
              <ImpactBox
                value={<CountUp to={27} prefix="+" suffix="%" />}
                label="Sessions per user (practice mode usage)"
              />
              <ImpactBox
                value={<CountUp to={31} prefix="-" suffix="%" />}
                label="In first-session drop-off"
              />
            </div>
            <div className="mt-8">
              <MoreDetail summary="How I measured">
                <p className="max-w-[38rem]">
                  I compared all active users in the ~2–4 weeks after release
                  with the 2–4 weeks before. There were no major promos or
                  unrelated product changes during this period.
                </p>
              </MoreDetail>
            </div>
          </Reveal>

          <section className="mt-28 md:mt-40">
            <LitLines
              className="space-y-6 text-[1.75rem] leading-[120%] tracking-tight md:space-y-8 md:text-[2.75rem]"
              lines={[
                "Tyler opens SudoStudy after class. So many subjects to choose from.",
                <>
                  None answer the only question he cares about:{" "}
                  <span className="italic">what should I study next?</span>
                </>,
                "He clicks a few menus. Closes the tab.",
                "Plans to “study later.”",
              ]}
            />

            <Reveal className="mt-24 md:mt-32">
              <p className="text-base leading-[160%]">
                I saw versions of this across 20 student interviews:
              </p>
            </Reveal>
            <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
              {quotes.map((quote, index) => (
                <Reveal key={quote.attribution} delay={index * 120}>
                  <CaseQuote attribution={quote.attribution}>
                    {quote.text}
                  </CaseQuote>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-16">
              <Wide>
                <Image
                  src="/case-studies/sudostudy/interview-snapshot.avif"
                  alt="Six video calls from the student interviews, with the students blurred"
                  width={3201}
                  height={1055}
                  sizes="(max-width: 1152px) 100vw, 1152px"
                  className="h-auto w-full"
                />
              </Wide>
            </Reveal>
            <div className="mt-10">
              <Wide>
                <MoreDetail summary="See the research board">
                  <FigmaBoard
                    fileKey="k26UZP69yfoEOWNtfupB9C"
                    fileName="SudoStudy---UX-Research"
                    nodeId="0-1"
                    title="SudoStudy UX research board in FigJam"
                    snapshot="/case-studies/sudostudy/research-synthesis.avif"
                    snapshotAlt="Research board with interview insights, user testing, PostHog insights and a competitor analysis"
                  />
                </MoreDetail>
              </Wide>
            </div>
          </section>

          <section className="mt-28 md:mt-40">
            <LitLines
              className="text-[1.75rem] leading-[120%] tracking-tight md:text-[2.75rem]"
              lines={[
                "This became the brief:",
                <>
                  make the next step obvious and rewarding - <em>fast</em>.
                </>,
              ]}
            />
            <Reveal>
              <p className="mt-8 max-w-[38rem] text-lg leading-[160%] text-white/75">
                Together with PostHog session replays, the interviews drove
                three product bets.
              </p>
            </Reveal>
          </section>

          <div className="mt-24 space-y-28 md:mt-32 md:space-y-40">
            <Bet
              number={1}
              title="Fix first-run friction"
              problem="Sign up, sign in, magic link and password all lived in one modal. It sometimes failed, and many people bounced before seeing value."
              changes={[
                "Separate paths for sign up and sign in",
                "A short onboarding that ends on “Start practicing”",
                "Crisp, action-first copy",
              ]}
              tradeOff="We kept onboarding short to ship fast. Deeper personalization moved later."
              result={<CountUp to={31} prefix="-" suffix="%" />}
              resultLabel="Immediate drop-offs. More students reached their first real practice session."
            >
              <BeforeAfter
                label="‘Getting Started’ modal"
                before={{
                  src: "/case-studies/sudostudy/old-getting-started-modal.png",
                  alt: "Old modal with email, magic link, password, Google and Microsoft in one place",
                }}
                after={{
                  src: "/case-studies/sudostudy/new-getting-started-modal.png",
                  alt: "New modal for signing up only, with a separate link to sign in",
                }}
                width={2316}
                height={1156}
              />
              <InViewVideo
                src="/case-studies/sudostudy/onboarding-walkthrough.mp4"
                poster="/case-studies/sudostudy/onboarding-walkthrough-poster.jpg"
                label="Walkthrough of the onboarding prototype"
                width={1600}
                height={798}
              />
              <MoreDetail summary="Compare the old and new user flows">
                <div className="grid items-start gap-10 sm:grid-cols-2">
                  <StepImage
                    src="/case-studies/sudostudy/old-onboarding-user-flow.png"
                    alt="Old flow: the landing page leads to a Get Started modal or straight to the dashboard"
                    caption="Before"
                    width={1493}
                    height={346}
                    maxWidth="25.8125rem"
                    onPaper
                  />
                  <StepImage
                    src="/case-studies/sudostudy/new-onboarding-user-flow.png"
                    alt="New flow: sign up, choose student or teacher, study level, subjects and school, then the dashboard"
                    caption="After"
                    width={1040}
                    height={1088}
                    maxWidth="18.7367rem"
                    onPaper
                  />
                </div>
              </MoreDetail>
            </Bet>

            <Bet
              number={2}
              title="Make “what’s next” obvious"
              problem="Home didn’t guide the next action. Students couldn’t see progress or gaps."
              changes={[
                "Health Score: how often you answer correctly",
                "Coverage Score: how much of a topic you’ve touched",
                "Recommended Topics, based on those two signals",
                "A daily streak for frequent, shorter sessions",
              ]}
              tradeOff="We deferred advanced recommendation tuning to focus on activation and return usage first."
              result={<CountUp from={1280} to={2187} />}
              resultLabel="Weekly users, up from 1,280. Students had a clear next step."
            >
              <BeforeAfter
                label="Home dashboard"
                before={{
                  src: "/case-studies/sudostudy/old-home-dashboard.png",
                  alt: "Old home: a long list of subjects for every level",
                }}
                after={{
                  src: "/case-studies/sudostudy/new-home-dashboard.png",
                  alt: "New home: assigned quizzes, subject health, a streak and the student’s own subjects",
                }}
                width={2322}
                height={1323}
              />
              <BeforeAfter
                label="Subject dashboard"
                before={{
                  src: "/case-studies/sudostudy/old-subject-dashboard.png",
                  alt: "Old physics page, with a separate report of red and green bars per topic",
                }}
                after={{
                  src: "/case-studies/sudostudy/new-subject-dashboard.png",
                  alt: "New physics dashboard with Health Score, Coverage Score and Recommended Topics",
                }}
                width={2323}
                height={1322}
              />
            </Bet>

            <Bet
              number={3}
              title="Reduce cognitive load in practice"
              problem="Competing CTAs, redundant options and no obvious exit got in the way of the first question."
              changes={[
                "Difficulty and topic first, one topic per session",
                "A clear ‘Exit practice’ control",
                "Secondary actions behind an options menu",
                "A clean question area: answer → feedback → next",
              ]}
              tradeOff="One topic at a time limits “batching,” but it matches how students actually work. Multi-topic practice is bookmarked as an advanced mode."
              result={<CountUp to={27} prefix="+" suffix="%" />}
              resultLabel="Practice per user. Students spent less time deciding and more time practicing."
            >
              <BeforeAfter
                label="Practice mode"
                before={{
                  src: "/case-studies/sudostudy/old-practice-mode.png",
                  alt: "Old practice mode: banners, tabs and a wall of filters around the question",
                }}
                after={{
                  src: "/case-studies/sudostudy/new-practice-mode.png",
                  alt: "New practice mode: difficulty and topic on the left, one question on the right",
                }}
                width={2323}
                height={1343}
              />
            </Bet>
          </div>

          <section className="mt-28 md:mt-40">
            <Reveal>
              <SectionHeading>What didn’t work</SectionHeading>
              <p className="mt-6 max-w-[38rem] text-lg leading-[160%] text-white/75">
                This card under-performed until I gave it a clear primary
                button. Simple beats clever when users are anxious to start.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-8">
              <Reveal>
                <CtaCard
                  caption="Before"
                  src="/case-studies/sudostudy/enter-practice-mode.svg"
                  alt="Old card, titled ‘Enter practice mode’, with a small arrow"
                />
              </Reveal>
              <Reveal delay={150}>
                <CtaCard
                  caption="After"
                  src="/case-studies/sudostudy/start-practicing.svg"
                  alt="New card with a ‘Start practicing’ button"
                />
              </Reveal>
            </div>
          </section>

          <Reveal className="mt-28 md:mt-40">
            <section className="glass-card rounded-2xl px-6 py-10 sm:px-10 sm:py-14">
              <h2 className="text-base font-medium text-foreground">
                🤔 Reflections
              </h2>
              <p className="mt-5 text-2xl leading-[130%] tracking-tight text-foreground sm:text-[2rem]">
                Even small friction points can pile up, but thoughtful design
                rooted in user needs makes a measurable difference.
              </p>
            </section>
          </Reveal>
        </article>
      </main>

      <CaseStudyOtherProjectsEnd omitCaseStudyHref="/case-study/sudostudy" />

      <SiteFooter />
    </div>
  );
}
