import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { SmoothScroll } from "@/components/landing/smooth-scroll";
import { Reveal } from "@/components/landing/reveal";
import { InstantScrollTop } from "@/components/case-study/instant-scroll-top";
import {
  LabeledBlock,
  NumberedBet,
  Prose,
  SectionHeading,
  SubHeading,
} from "@/components/case-study/case-study-ui";

export const metadata: Metadata = {
  title: "Designing Parentify | A reflective parenting app for south asian families",
  description:
    "A UX case study on Parentify: scenario-based learning, mixed-emotion check-ins, and culturally aware design for South Asian families.",
};

function SvgFigure({
  src,
  alt,
  caption,
  imageClassName,
}: {
  src: string;
  alt: string;
  caption: string;
  imageClassName?: string;
}) {
  return (
    <figure className="mt-8 flex flex-col items-center gap-4 text-center text-[#5f5f5f] md:relative md:left-1/2 md:-translate-x-1/2 md:w-[min(100vw,80rem)]">
      <figcaption className="text-xs italic leading-[150%]">{caption}</figcaption>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className={`mx-auto block h-auto w-full ${
          imageClassName ?? "max-w-[18rem] sm:max-w-[21rem]"
        }`}
        loading="lazy"
      />
    </figure>
  );
}

function SvgPair({
  left,
  right,
}: {
  left: { src: string; alt: string; caption: string; imageClassName?: string };
  right: { src: string; alt: string; caption: string; imageClassName?: string };
}) {
  return (
    <div className="mx-auto mt-8 w-full max-w-[44rem]">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-3">
        <figure className="flex flex-col items-center gap-4 text-center text-[#5f5f5f]">
          <figcaption className="text-xs italic leading-[150%]">
            {left.caption}
          </figcaption>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={left.src}
            alt={left.alt}
            className={`h-auto w-full ${
              left.imageClassName ?? "max-w-[18rem] sm:max-w-[21rem]"
            }`}
            loading="lazy"
          />
        </figure>
        <figure className="flex flex-col items-center gap-4 text-center text-[#5f5f5f]">
          <figcaption className="text-xs italic leading-[150%]">
            {right.caption}
          </figcaption>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={right.src}
            alt={right.alt}
            className={`h-auto w-full ${
              right.imageClassName ?? "max-w-[18rem] sm:max-w-[21rem]"
            }`}
            loading="lazy"
          />
        </figure>
      </div>
    </div>
  );
}

export default async function ParentifyCaseStudy({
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
      className="bg-white text-[#151515]"
      data-disable-reveal={disableReveal ? "true" : undefined}
    >
      <InstantScrollTop />
      <SmoothScroll />
      <SiteHeader />

      <Reveal immediate>
        <div className="w-full bg-[#d9d9d9]">
          <Image
            src="/case-studies/Parentify/parentify-hero.png"
            alt="Parentify app screens and brand"
            width={5760}
            height={1640}
            priority
            quality={90}
            sizes="100vw"
            className="h-auto w-full"
          />
        </div>
      </Reveal>

      <main className="mx-auto w-full max-w-4xl px-5 pb-16 pt-16 sm:px-8 md:px-10 md:pt-24">
        <article className="space-y-20">
          <Reveal immediate delay={150} as="header" className="space-y-10">
            <h1 className="text-[1.375rem] font-medium leading-[120%] tracking-tight text-balance sm:text-[2.5rem]">
              Building emotional intelligence with Parentify through culturally
              aware design
            </h1>

            <dl className="space-y-2 text-base leading-7 text-[#151515]">
              <div>
                <dt className="inline font-bold">Role: </dt>
                <dd className="inline">Product Designer</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal>
            <section className="space-y-10">
              <div
                className="text-xl leading-[120%] text-[#151515] md:text-[2.75rem]"
                style={{ letterSpacing: "0.3px" }}
              >
                <p>A mother tells me,</p>
                <p className="mt-8 font-light italic md:mt-10">
                  &ldquo;When he throws a fit, I explain why he must stop. It only
                  makes him cry harder. What else should I do?&rdquo;
                </p>
                <p className="mt-8 md:mt-10">
                  She knows the rules. She doesn&apos;t yet have a language for
                  feelings under the rules.
                </p>
                <p className="mt-8 md:mt-10">
                  Parentify explores that gap, with practice, not judgment.
                </p>
              </div>

            </section>
          </Reveal>

          <Reveal>
            <section className="space-y-6">
              <SectionHeading>What I set out to change</SectionHeading>
              <ul className="list-disc space-y-4 pl-6 text-base leading-7 text-[#151515]/80 marker:text-[#151515]/40">
                <li>
                  In interviews (6 parents, 4 young adults), many defaulted to
                  logic and discipline, not emotion coaching. They wanted simple
                  ways to respond in stressful moments.
                </li>
                <li>
                  People struggled to name feelings. Labels sometimes blocked
                  reflection.
                </li>
                <li>
                  Parents asked for practical, short help, not lectures.
                </li>
                <li>
                  Many wanted a place to share small wins and struggles without
                  shame.
                </li>
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-2xl font-normal leading-[120%] text-[#151515] sm:text-[2rem]">
                How might we...
                <br />
                help current and future South Asian parents become more emotionally
                aware, communicative, and nurturing in their parenting approach?
              </h2>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
                I broke this into behaviors:
              </h2>
              <figure className="mt-6 flex flex-col items-center gap-4 text-center text-[#5f5f5f] md:relative md:left-1/2 md:-translate-x-1/2 md:w-[min(100vw,80rem)]">
                <figcaption className="sr-only">
                  Notice, name, respond, reflect framework
                </figcaption>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/case-studies/Parentify/notice-name-respond-reflect.svg"
                  alt="Diagram: notice, name, respond, reflect"
                  className="h-auto w-full max-w-3xl"
                  loading="lazy"
                />
              </figure>
              <h3 className="mt-16 text-3xl font-medium tracking-tight sm:text-4xl">
                Product in three ideas
              </h3>
            </section>
          </Reveal>

          <Reveal className="-mt-8 sm:-mt-10">
            <NumberedBet
              number={1}
              title="Scenario-based quizzes (no pass/fail)"
            >
              <Prose>
                <p>
                  Short, real-life scenarios. Each option reveals a likely
                  emotional outcome, not a verdict. The goal is to practice
                  responses, see consequences, and reflect.
                </p>
              </Prose>
              <SvgFigure
                src="/case-studies/Parentify/scenario-based-quiz.svg"
                alt="Parentify scenario-based quiz screens"
                caption="Scenario based quiz"
                imageClassName="max-w-5xl"
              />
            </NumberedBet>
          </Reveal>

          <Reveal>
            <NumberedBet number={2} title="Mixed-emotion check-ins">
              <Prose>
                <p>
                  Simple emoji sliders accessible from home screen, for multiple
                  feelings at once (e.g., a little happy, quite nervous). This
                  avoids forcing labels and builds self-awareness over time.
                </p>
              </Prose>
              <SvgPair
                left={{
                  src: "/case-studies/Parentify/home-screen.svg",
                  alt: "Parentify home screen",
                  caption: "Home screen",
                }}
                right={{
                  src: "/case-studies/Parentify/mood-tracker.svg",
                  alt: "Parentify mood tracker",
                  caption: "Mood tracker",
                }}
              />
            </NumberedBet>
          </Reveal>

          <Reveal className="-mt-8 sm:-mt-10">
            <NumberedBet number={3} title="Curated reads & community">
              <Prose>
                <p>
                  5-15 minute reads tie actions to psychology. A moderated space
                  lets parents share small wins. Posts can be anonymous or named.
                </p>
              </Prose>
              <SvgPair
                left={{
                  src: "/case-studies/Parentify/read-of-the-day.svg",
                  alt: "Parentify read of the day",
                  caption: "Read of the day",
                }}
                right={{
                  src: "/case-studies/Parentify/curated-community.svg",
                  alt: "Parentify curated community",
                  caption: "Curated community",
                }}
              />
            </NumberedBet>
          </Reveal>

          <Reveal>
            <section className="space-y-12">
              <SectionHeading>Key design decisions (and why)</SectionHeading>

              <div className="space-y-10">
                <SubHeading>Replace correctness with consequences</SubHeading>
                <LabeledBlock label="Problem">
                  <p>
                    My first quiz version graded answers as correct/incorrect.
                    Testers shut down. Shame blocked learning.
                  </p>
                </LabeledBlock>
                <LabeledBlock label="Decisions">
                  <p>
                    Swap to outcome-based feedback. Every choice shows what might
                    happen to the child&apos;s feelings, connection, and
                    regulation. No score at the question level. No shaming copy.
                  </p>
                </LabeledBlock>
                <SvgPair
                  left={{
                    src: "/case-studies/Parentify/version-1-correct-incorrect-approach.svg",
                    alt: "Quiz version 1 with correct and incorrect answers",
                    caption: "Version 1 with correct/incorrect answer approach",
                  }}
                  right={{
                    src: "/case-studies/Parentify/version-2-outcome-based-approach.svg",
                    alt: "Quiz version 2 with outcome-based feedback",
                    caption: "Version 2 with outcome based approach",
                  }}
                />

                <h4 className="text-lg font-medium tracking-tight text-[#151515]">
                  How we summarize growth
                </h4>
                <p className="text-base leading-7 text-[#151515]/80">
                  At the end of a quiz, show a five-bar profile instead of a
                  pass/fail:
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-base leading-7 text-[#151515]/80 marker:text-[#151515]/40">
                  <li>Empathy</li>
                  <li>Validation</li>
                  <li>Emotion regulation</li>
                  <li>Respect for autonomy</li>
                  <li>Communication clarity</li>
                </ul>
                <SvgFigure
                  src="/case-studies/Parentify/quiz-results.svg"
                  alt="Parentify quiz results with five-bar profile"
                  caption="Quiz results"
                imageClassName="max-w-[14rem] sm:max-w-[16rem]"
                />
              </div>

              <div className="space-y-10 border-t border-[#151515]/10 pt-12">
                <SubHeading>Mixed-emotion mood tracker</SubHeading>
                <LabeledBlock label="Problem">
                  <p>
                    Participants struggled to label a single feeling. The words
                    became the blocker.
                  </p>
                </LabeledBlock>
                <LabeledBlock label="Decisions">
                  <p>
                    Use emoji & intensity sliders so people can record two or
                    three feelings at once. Nudge a short reflection (&ldquo;What
                    happened just before?&rdquo;). Over time, show a personal
                    trend-line.
                  </p>
                </LabeledBlock>
              </div>

              <div className="space-y-6 border-t border-[#151515]/10 pt-12">
                <SubHeading>A safe, lightweight community</SubHeading>
                <ul className="list-disc space-y-3 pl-6 text-base leading-7 text-[#151515]/80 marker:text-[#151515]/40">
                  <li>Pre-post reminder: keep it kind and specific.</li>
                  <li>Report / mute / block built in.</li>
                  <li>
                    Soft filters for profanity and crisis keywords with links to
                    resources.
                  </li>
                  <li>
                    Pseudonyms by default; users can reveal their name if they
                    choose.
                  </li>
                  <li>
                    Clear house rules: no diagnoses, no shaming kids, no medical
                    advice.
                  </li>
                </ul>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="space-y-8">
              <SectionHeading>
                Onboarding that personalizes without prying
              </SectionHeading>
              <Prose>
                <p>
                  A short flow sets language (English/Urdu), parent status, and
                  child age band. This gates features (e.g., child mood tracking
                  only if you identify as a parent) and seeds relevant scenarios
                  and reads.
                </p>
              </Prose>
              <SvgFigure
                src="/case-studies/Parentify/feature-walkthrough.svg"
                alt="Parentify feature walk-through"
                caption="Feature walk-through"
                imageClassName="max-w-5xl"
              />
              <SvgFigure
                src="/case-studies/Parentify/onboarding-questions.svg"
                alt="Parentify onboarding questions"
                caption="Onboarding questions"
                imageClassName="max-w-5xl"
              />
            </section>
          </Reveal>

          <Reveal>
            <section className="space-y-6">
              <SectionHeading>Evidence & validation</SectionHeading>
              <ul className="list-disc space-y-3 pl-6 text-base leading-7 text-[#151515]/80 marker:text-[#151515]/40">
                <li>
                  10 qualitative interviews informed scenarios, language, and
                  safety defaults.
                </li>
                <li>
                  A collaborating psychologist sense-checked scenarios and outcome
                  copy.
                </li>
                <li>
                  Prototype sessions suggested higher willingness to practice when
                  outcomes replaced grades and when mixed-emotion sliders were
                  available.
                </li>
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section className="space-y-6">
              <SectionHeading>How I worked</SectionHeading>
              <ul className="list-disc space-y-3 pl-6 text-base leading-7 text-[#151515]/80 marker:text-[#151515]/40">
                <li>
                  Solo end-to-end: research, IA, UI, Urdu/English variants,
                  prototypes, and testing.
                </li>
                <li>
                  Translated theory into practice-first UX (short reads, concrete
                  scenarios).
                </li>
                <li>Designed for privacy by default and RTL readiness.</li>
                <li>
                  Kept copy non-judgmental. Used simple, human language.
                </li>
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section className="space-y-4">
              <SectionHeading>Notes on scope and intent</SectionHeading>
              <Prose>
                <p>
                  Parentify doesn&apos;t &ldquo;solve&rdquo; parenting. It helps
                  parents practice emotionally supportive responses and talk about
                  what works. Starting that conversation is the goal.
                </p>
              </Prose>
            </section>
          </Reveal>

          <Reveal>
            <section className="space-y-6">
              <SectionHeading>What I&apos;d do next</SectionHeading>
              <ul className="list-disc space-y-3 pl-6 text-base leading-7 text-[#151515]/80 marker:text-[#151515]/40">
                <li>
                  Clinician review loop; build a tiny editor so psychologists can
                  refine scenario outcomes.
                </li>
                <li>
                  Scenario packs; age-specific sets (toddlers, school-age, teens).
                </li>
                <li>
                  Safety tooling; moderator queue, and crisis resources
                  localization.
                </li>
              </ul>
            </section>
          </Reveal>
        </article>
      </main>

      <section className="border-t border-[#151515]/10 bg-white">
        <div className="mx-auto w-full max-w-6xl px-5 pt-16 pb-2 sm:px-8 md:px-10">
          <Reveal>
            <h2 className="mb-10 text-2xl font-medium tracking-tight sm:text-3xl">
              Other case studies
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            <Reveal>
              <Link
                href="/case-study/sudostudy?from=other-case-studies"
                scroll={false}
                className="group block"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#e5e5e3]">
                  <Image
                    src="/case-studies/cards/sudostudy.png"
                    alt="SudoStudy case study cover"
                    width={1600}
                    height={1200}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="mt-5 flex items-center gap-2">
                  <Image
                    src="/logos/sudostudy-brand.svg"
                    alt=""
                    width={24}
                    height={24}
                    aria-hidden="true"
                    className="h-6 w-6 object-contain"
                  />
                  <span className="text-sm font-medium text-[#151515]">
                    SudoStudy
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-medium tracking-tight">
                  Redesigning SudoStudy; an AI-powered Ed-tech platform, to help
                  students study smarter
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#151515]/75">
                  I led the full product redesign, from research to UI, focusing
                  on simplifying learning workflows. The result was{" "}
                  <strong className="font-bold text-[#151515]">+66.7%</strong>{" "}
                  weekly active users,{" "}
                  <strong className="font-bold text-[#151515]">27%</strong>{" "}
                  higher session usage per user, and a{" "}
                  <strong className="font-bold text-[#151515]">31%</strong> drop
                  in first-session exits.
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#1A25C5] transition-colors hover:text-[#888FFF]">
                  View case study
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-4 w-4"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="8 7 17 7 17 16" />
                  </svg>
                </span>
              </Link>
            </Reveal>

            <Reveal>
              <Link
                href="/case-study/unity?from=other-case-studies"
                scroll={false}
                className="group block"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#e5e5e3]">
                  <Image
                    src="/case-studies/cards/unation.png"
                    alt="UNATION case study cover"
                    width={1600}
                    height={1200}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="mt-5 flex items-center gap-2">
                  <Image
                    src="/logos/unation-brand.svg"
                    alt=""
                    width={24}
                    height={24}
                    aria-hidden="true"
                    className="h-6 w-6 object-contain"
                  />
                  <span className="text-sm font-medium text-[#151515]">
                    UNATION
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-medium tracking-tight">
                  Solving fragmentation with the Unity Design System for UNATION;
                  an event discovery platform
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#151515]/75">
                  I led the creation of the Unity Design System, redesigned the
                  event creation flow, shipped PWA versions of their apps, and
                  launched a new revenue surface feature called “Experiences.”
                  The result was{" "}
                  <strong className="font-bold text-[#151515]">2x</strong> faster
                  event publishing,{" "}
                  <strong className="font-bold text-[#151515]">+18%</strong> in
                  cross-platform user engagement, and{" "}
                  <strong className="font-bold text-[#151515]">110</strong>{" "}
                  “Experiences” sold within weeks of launch.
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#1A25C5] transition-colors hover:text-[#888FFF]">
                  View case study
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-4 w-4"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="8 7 17 7 17 16" />
                  </svg>
                </span>
              </Link>
            </Reveal>
          </div>

          <Reveal>
            <div className="mt-24">
              <Link
                href="/"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#151515] transition-colors hover:text-[#888FFF]"
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-4 w-4 bg-current"
                  style={{
                    WebkitMaskImage: "url(/icons/chevron-left.svg)",
                    maskImage: "url(/icons/chevron-left.svg)",
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                    WebkitMaskPosition: "center",
                    maskPosition: "center",
                    WebkitMaskSize: "contain",
                    maskSize: "contain",
                  }}
                />
                Back to home
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
