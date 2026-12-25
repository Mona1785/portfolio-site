import Image from "next/image";
import type { Metadata } from "next";
import type React from "react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { SmoothScroll } from "@/components/landing/smooth-scroll";
import { Reveal } from "@/components/landing/reveal";
import { CaseStudyOtherProjectsEnd } from "@/components/case-study/case-study-other-projects-end";
import { InstantScrollTop } from "@/components/case-study/instant-scroll-top";
import { BeforeAfter } from "@/components/case-study/before-after";
import { LitLines } from "@/components/case-study/lit-lines";
import { MoodSliders } from "@/components/case-study/mood-sliders";
import { QuizDemo } from "@/components/case-study/quiz-demo";
import { QuizResults } from "@/components/case-study/quiz-results";
import { ScreenRow } from "@/components/case-study/screen-row";
import {
  LabeledBlock,
  NumberedBet,
  Prose,
  SectionHeading,
  SubHeading,
  Wide,
} from "@/components/case-study/case-study-ui";

export const metadata: Metadata = {
  title:
    "Designing Parentify | A reflective parenting app for south asian families",
  description:
    "A UX case study on Parentify: scenario-based learning, mixed-emotion check-ins, and culturally aware design for South Asian families.",
};

function Caption({ children }: { children: React.ReactNode }) {
  return (
    <figcaption className="mb-4 text-center text-xs italic leading-[150%] text-[#5f5f5f]">
      {children}
    </figcaption>
  );
}

/** Two phone screens that arrive one after the other. */
function ScreenPair({
  children,
}: {
  children: [React.ReactNode, React.ReactNode];
}) {
  return (
    <div className="mx-auto grid w-full max-w-[44rem] grid-cols-1 justify-items-center gap-10 sm:grid-cols-2 sm:gap-6">
      {children.map((screen, index) => (
        <Reveal
          key={index}
          delay={index * 150}
          className="w-full max-w-[18rem] sm:max-w-[21rem]"
        >
          <figure>{screen}</figure>
        </Reveal>
      ))}
    </div>
  );
}

function Screen({
  src,
  alt,
  caption,
  width,
  height,
}: {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}) {
  return (
    <>
      <Caption>{caption}</Caption>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="h-auto w-full"
        loading="lazy"
      />
    </>
  );
}

/**
 * Names one side of the before and after phone. The arrow points at the phone,
 * which is beside the label on wide screens and below it on small ones.
 */
function VersionLabel({
  side,
  children,
}: {
  side: "left" | "right";
  children: React.ReactNode;
}) {
  const left = side === "left";
  return (
    <div
      className={`flex flex-col justify-between gap-2 text-[#5f5f5f] md:row-start-1 md:mt-72 md:justify-start ${
        left
          ? "items-start md:col-start-1 md:items-end md:text-right"
          : "items-end text-right md:col-start-3 md:items-start md:text-left"
      }`}
    >
      <svg
        aria-hidden="true"
        width="40"
        height="16"
        viewBox="0 0 40 16"
        fill="none"
        className={`order-last my-3 rotate-90 md:order-first md:my-0 ${
          left ? "md:rotate-0" : "md:rotate-180"
        }`}
      >
        <path
          d="M1 8h37M31 1l7 7-7 7"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <p className="text-xs italic leading-[150%] text-balance md:max-w-[12rem] md:text-sm">
        {children}
      </p>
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
        <article className="space-y-24 md:space-y-32">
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

          <LitLines
            className="space-y-8 text-[1.75rem] leading-[120%] tracking-tight md:text-[2.75rem] md:space-y-10"
            lines={[
              "A mother tells me,",
              <span key="quote" className="font-light italic">
                &ldquo;When he throws a fit, I explain why he must stop. It only
                makes him cry harder. What else should I do?&rdquo;
              </span>,
              "She knows the rules. She doesn’t yet have a language for feelings under the rules.",
              "Parentify explores that gap, with practice, not judgment.",
            ]}
          />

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
                <li>Parents asked for practical, short help, not lectures.</li>
                <li>
                  Many wanted a place to share small wins and struggles without
                  shame.
                </li>
              </ul>
            </section>
          </Reveal>

          <LitLines
            className="text-[1.75rem] leading-[120%] tracking-tight md:text-[2.75rem]"
            lines={[
              "How might we...",
              "help current and future South Asian parents become more emotionally aware, communicative, and nurturing in their parenting approach?",
            ]}
          />

          <section>
            <Reveal>
              <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
                I broke this into behaviors:
              </h2>
            </Reveal>
            <div className="mx-auto mt-8 max-w-3xl">
              <ScreenRow
                src="/case-studies/Parentify/notice-name-respond-reflect.svg"
                alt="Diagram: notice, name, respond, reflect"
                caption="Notice, name, respond, reflect framework"
                captionHidden
                width={800}
                height={74}
                cuts={[176, 386, 594]}
                swipeOnPhone={false}
              />
            </div>
          </section>

          <div className="space-y-16 md:space-y-24">
            <Reveal>
              <h3 className="text-3xl font-medium tracking-tight sm:text-4xl">
                Product in three ideas
              </h3>
            </Reveal>

            <Reveal>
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
                <figure>
                  <Caption>Scenario based quiz</Caption>
                  <QuizDemo
                    src="/case-studies/Parentify/scenario-based-quiz.svg"
                    alt="Parentify scenario-based quiz: your child is getting uncomfortable in a restaurant. How will you act?"
                  />
                </figure>
              </NumberedBet>
            </Reveal>

            <div className="space-y-10">
              <Reveal>
                <NumberedBet number={2} title="Mixed-emotion check-ins">
                  <Prose>
                    <p>
                      Simple emoji sliders accessible from home screen, for
                      multiple feelings at once (e.g., a little happy, quite
                      nervous). This avoids forcing labels and builds
                      self-awareness over time.
                    </p>
                  </Prose>
                </NumberedBet>
              </Reveal>
              <ScreenPair>
                <Screen
                  src="/case-studies/Parentify/home-screen.svg"
                  width={269}
                  height={578}
                  alt="Parentify home screen"
                  caption="Home screen"
                />
                <>
                  <Caption>Mood tracker</Caption>
                  <MoodSliders alt="Parentify mood tracker: how are you feeling today?" />
                </>
              </ScreenPair>
            </div>

            <div className="space-y-10">
              <Reveal>
                <NumberedBet number={3} title="Curated reads & community">
                  <Prose>
                    <p>
                      5-15 minute reads tie actions to psychology. A moderated
                      space lets parents share small wins. Posts can be
                      anonymous or named.
                    </p>
                  </Prose>
                </NumberedBet>
              </Reveal>
              <ScreenPair>
                <Screen
                  src="/case-studies/Parentify/read-of-the-day.svg"
                  width={289}
                  height={619}
                  alt="Parentify read of the day"
                  caption="Read of the day"
                />
                <Screen
                  src="/case-studies/Parentify/curated-community.svg"
                  width={292}
                  height={626}
                  alt="Parentify curated community"
                  caption="Curated community"
                />
              </ScreenPair>
            </div>
          </div>

          <section className="space-y-12">
            <Reveal>
              <SectionHeading>Key design decisions (and why)</SectionHeading>
            </Reveal>

            <div className="space-y-10">
              <Reveal className="space-y-10">
                <SubHeading>Replace correctness with consequences</SubHeading>
                <LabeledBlock label="Problem">
                  <p>
                    My first quiz version graded answers as correct/incorrect.
                    Testers shut down. Shame blocked learning.
                  </p>
                </LabeledBlock>
                <LabeledBlock label="Decisions">
                  <p>
                    Swap to outcome-based feedback. Every choice shows what
                    might happen to the child&apos;s feelings, connection, and
                    regulation. No score at the question level. No shaming copy.
                  </p>
                </LabeledBlock>
              </Reveal>
              <Reveal>
                <div className="mx-auto grid max-w-[21rem] grid-cols-2 gap-x-8 gap-y-4 md:max-w-none md:grid-cols-[1fr_21rem_1fr]">
                  <VersionLabel side="left">
                    Version 1 with correct/incorrect answer approach
                  </VersionLabel>
                  <VersionLabel side="right">
                    Version 2 with outcome based approach
                  </VersionLabel>
                  <div className="col-span-2 md:col-span-1 md:col-start-2 md:row-start-1">
                    <BeforeAfter
                      label="Quiz screen"
                      before={{
                        src: "/case-studies/Parentify/version-1-correct-incorrect-approach.svg",
                        alt: "Quiz version 1 with correct and incorrect answers",
                      }}
                      after={{
                        src: "/case-studies/Parentify/version-2-outcome-based-approach.svg",
                        alt: "Quiz version 2 with outcome-based feedback",
                      }}
                      width={283}
                      height={608}
                    />
                  </div>
                </div>
              </Reveal>

              <Reveal className="space-y-6">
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
              </Reveal>
              <Reveal>
                <figure className="mx-auto w-full max-w-[16rem]">
                  <Caption>Quiz results</Caption>
                  <QuizResults alt="Parentify quiz results with five-bar profile" />
                </figure>
              </Reveal>
            </div>

            <Reveal>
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
                    three feelings at once. Nudge a short reflection
                    (&ldquo;What happened just before?&rdquo;). Over time, show
                    a personal trend-line.
                  </p>
                </LabeledBlock>
              </div>
            </Reveal>

            <Reveal>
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
            </Reveal>
          </section>

          <section className="space-y-12">
            <Reveal className="space-y-8">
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
            </Reveal>
            <Wide>
              <ScreenRow
                src="/case-studies/Parentify/feature-walkthrough.svg"
                alt="Parentify feature walk-through"
                caption="Feature walk-through"
                width={1183}
                height={623}
                cuts={[293.5, 591.5, 889.5]}
              />
            </Wide>
            <Wide>
              <ScreenRow
                src="/case-studies/Parentify/onboarding-questions.svg"
                alt="Parentify onboarding questions"
                caption="Onboarding questions"
                width={1184}
                height={500}
                cuts={[235, 473, 711, 948.5]}
              />
            </Wide>
          </section>

          <Reveal>
            <section className="space-y-6">
              <SectionHeading>Evidence & validation</SectionHeading>
              <ul className="list-disc space-y-3 pl-6 text-base leading-7 text-[#151515]/80 marker:text-[#151515]/40">
                <li>
                  10 qualitative interviews informed scenarios, language, and
                  safety defaults.
                </li>
                <li>
                  A collaborating psychologist sense-checked scenarios and
                  outcome copy.
                </li>
                <li>
                  Prototype sessions suggested higher willingness to practice
                  when outcomes replaced grades and when mixed-emotion sliders
                  were available.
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
                  Translated theory into practice-first UX (short reads,
                  concrete scenarios).
                </li>
                <li>Designed for privacy by default and RTL readiness.</li>
                <li>Kept copy non-judgmental. Used simple, human language.</li>
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section className="space-y-4">
              <SectionHeading>Notes on scope and intent</SectionHeading>
              <Prose>
                <p>
                  Parentify doesn&apos;t &ldquo;solve&rdquo; parenting. It helps
                  parents practice emotionally supportive responses and talk
                  about what works. Starting that conversation is the goal.
                </p>
              </Prose>
            </section>
          </Reveal>

          <Reveal>
            <section className="space-y-6">
              <SectionHeading>What I&apos;d do next</SectionHeading>
              <ul className="list-disc space-y-3 pl-6 text-base leading-7 text-[#151515]/80 marker:text-[#151515]/40">
                <li>
                  Clinician review loop; build a tiny editor so psychologists
                  can refine scenario outcomes.
                </li>
                <li>
                  Scenario packs; age-specific sets (toddlers, school-age,
                  teens).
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

      <CaseStudyOtherProjectsEnd omitCaseStudyHref="/case-study/parentify" />

      <SiteFooter />
    </div>
  );
}
