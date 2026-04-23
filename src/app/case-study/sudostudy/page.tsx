import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { SmoothScroll } from "@/components/landing/smooth-scroll";
import { Reveal } from "@/components/landing/reveal";
import { InstantScrollTop } from "@/components/case-study/instant-scroll-top";
import {
  CaseQuote,
  Divider,
  ImpactBox,
  LabeledBlock,
  NumberedBet,
  Prose,
  SectionHeading,
  StepImage,
  StepImagePair,
} from "@/components/case-study/case-study-ui";

export const metadata: Metadata = {
  title: "Redesigning SudoStudy | UX Case Study",
  description:
    "A UX case study on redesigning SudoStudy, an AI-powered ed-tech platform, to help students study smarter.",
};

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
      className="bg-white text-[#151515]"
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
        <article className="space-y-20">
          <Reveal immediate delay={150} as="header" className="space-y-10">
            <h1 className="text-[1.375rem] font-medium leading-[120%] tracking-tight text-balance sm:text-[2.5rem]">
              Redesigning SudoStudy; an AI-powered Ed-tech platform, to help
              students study smarter
            </h1>

            <dl className="space-y-2 text-base leading-7 text-[#151515]">
              <div>
                <dt className="inline font-bold">Role: </dt>
                <dd className="inline">Senior Product Designer</dd>
              </div>
              <div>
                <dt className="inline font-bold">Timeframe: </dt>
                <dd className="inline">
                  6 months (then ongoing product consulting)
                </dd>
              </div>
              <div>
                <dt className="inline font-bold">Business goals: </dt>
                <dd className="inline">
                  Lift WAU, increase sessions per user and decrease
                  first-session drop off
                </dd>
              </div>
            </dl>

            <div>
              <p className="text-base font-bold text-[#151515]">
                Business impact:
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-5 sm:grid-cols-3">
                <ImpactBox
                  value="+66.7%"
                  label={
                    <>
                      WAU
                      <br />
                      (from 1,280 to 2,187)
                    </>
                  }
                />
                <ImpactBox
                  value="+27%"
                  label="Sessions per user (practice mode usage)"
                />
                <ImpactBox value="-31%" label="In first-session drop-off" />
              </div>
            </div>
          </Reveal>

          <Divider />

          <Reveal>
          <section>
            <div
              className="text-xl leading-[120%] md:text-[2.75rem]"
              style={{ letterSpacing: "0.3px", marginBottom: "3.75rem" }}
            >
              Tyler opens SudoStudy after class. So many subjects to choose
              from.
              <br />
              <br />
              None answer the only question he cares about:
              <br />
              <span className="font-light italic">
                what should I study next?
              </span>
              <br />
              <br />
              He clicks a few menus.
              <br />
              Closes the tab.
              <br />
              Plans to “study later.”
            </div>

            <div className="text-base leading-[160%]">
              I saw versions of this across interviews:
            </div>

            <div className="mt-10 leading-[160%]">
              <CaseQuote attribution="Pugh, 16 years old, O Levels">
                I struggle to stay consistent with my schedule…sometimes I
                don’t even have one...it’s hard to figure out which topics I
                should focus on
              </CaseQuote>
              <div className="mt-10">
                <CaseQuote attribution="Cole, 17 years old, A Levels">
                  I get overwhelmed by all the topics and menus…I often skip
                  sessions...
                  <br />
                  I don’t know where to start next.
                </CaseQuote>
              </div>
              <div className="mt-10">
                <CaseQuote attribution="Grace, 16 years old, O Levels">
                  I am a bit lenient when self-assessing, I prefer external
                  feedback to gauge progress…delay in feedback makes I lose
                  interest
                </CaseQuote>
              </div>
            </div>

            <figure
              className="mt-[4.0625rem] flex flex-col items-center gap-4 text-center text-[#5f5f5f] md:relative md:left-1/2 md:-translate-x-1/2 md:w-[min(100vw,80rem)]"
            >
              <figcaption className="text-xs italic leading-[150%]">
                User interview snapshots
              </figcaption>
              <Image
                src="/case-studies/sudostudy/interview-snapshot.avif"
                alt="Grid of user interview video call snapshots"
                width={3201}
                height={1055}
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="h-auto w-full"
              />
            </figure>

            <div
              className="mt-16 text-xl leading-[120%] md:text-[2rem]"
            >
              This became the brief:
              <br />
              make the next step obvious and rewarding - <em>fast</em>.
            </div>

            <figure
              className="mt-[6.25rem] flex flex-col items-center gap-4 text-center text-[#5f5f5f] md:relative md:left-1/2 md:-translate-x-1/2 md:w-[min(100vw,80rem)]"
            >
              <figcaption className="text-xs italic leading-[150%]">
                Research synthesis
              </figcaption>
              <Image
                src="/case-studies/sudostudy/research-synthesis.avif"
                alt="Research synthesis whiteboard with sticky notes and insights"
                width={4740}
                height={2440}
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="h-auto w-full"
              />
            </figure>
          </section>
          </Reveal>

          <Reveal>
          <section className="space-y-6">
            <SectionHeading>What I walked into</SectionHeading>
            <ul className="list-disc space-y-4 pl-6 text-base leading-7 text-[#151515]/80 marker:text-[#151515]/40">
              <li>
                No onboarding. New users hit a combined auth modal: sign up,
                sign in, magic link, password, everything at once. It sometimes
                failed. Rage-clicks were common. People bounced.
              </li>
              <li>
                Practice mode was cluttered. Competing CTAs (“Give feedback,”
                “Buy subscription”). Redundant choices. No clear exit.
                Multi-select topics that didn’t match how students actually
                study.
              </li>
              <li>
                Home didn’t guide the next session. Students couldn’t see
                strengths, gaps, or coverage. They felt lost between subjects
                and topics.
              </li>
              <li>
                Desktop first, but mobile behavior mattered. The UI didn’t
                respect quick, focused sessions.
              </li>
            </ul>
          </section>
          </Reveal>

          <Reveal>
          <section>
            <h2 className="text-2xl font-normal leading-[120%] text-[#151515] sm:text-[2rem]">
              The bet:
              <br />
              If we reduce choice, surface the next best action, and fix
              first-run friction, students will activate faster and come back
              more often.
            </h2>
          </section>
          </Reveal>

          <Reveal>
          <section className="space-y-4">
            <SectionHeading>My role and how we worked</SectionHeading>
            <Prose>
              <p>
                I led end-to-end design across research, IA, UI, prototyping,
                and developer handoff. I joined sprint planning, wrote user
                stories with acceptance criteria, and partnered tightly with
                the founder, PMs, and a small dev team. We shipped in two-week
                increments, with clear “measure next” hooks in each release.
                Marketing later used the new visuals in campaigns and on the
                website.
              </p>
            </Prose>
          </section>
          </Reveal>

          <Reveal>
          <section className="space-y-6">
            <SectionHeading>Evidence that shaped the plan</SectionHeading>

            <LabeledBlock label="Session replays & funnels (PostHog):">
              <ul className="list-disc space-y-2 pl-6 marker:text-[#151515]/40">
                <li>
                  Confusing auth modal → immediate drop-offs after
                  sign-up/sign-in
                </li>
                <li>Unclear navigation in practice and quizzes</li>
                <li>“Too much, too soon” options causing paralysis</li>
                <li>
                  UI elements (buttons, instructional cues) needed to be more
                  explicit
                </li>
              </ul>
            </LabeledBlock>

            <LabeledBlock label="Interviews (20 students):">
              <ul className="list-disc space-y-2 pl-6 marker:text-[#151515]/40">
                <li>Students prefer one topic per session.</li>
                <li>They want external feedback and quick wins.</li>
                <li>
                  They need a sense of progress (how am I doing?) and coverage
                  (what have I touched?).
                </li>
              </ul>
            </LabeledBlock>
          </section>
          </Reveal>

          <section className="space-y-16">
            <Reveal>
              <SectionHeading>
                These insights drove three product bets:
              </SectionHeading>
            </Reveal>

            <Reveal>
            <NumberedBet
              number={1}
              title="Fix first-run friction - authentication and onboarding"
            >
              <LabeledBlock label="Problems">
                <p>
                  New users landed in a catch-all modal that mixed sign up,
                  sign in, magic link, and password flows. It was unreliable
                  and unclear. Many bounced before seeing value.
                </p>
              </LabeledBlock>

              <LabeledBlock label="Decisions">
                <ul className="list-disc space-y-2 pl-6 marker:text-[#151515]/40">
                  <li>
                    Separated authentication paths and hardened error states.
                  </li>
                  <li>
                    Introduced a short onboarding that sets intent and
                    momentum: pick subject(s), set a starting point, get a
                    clear “Start practicing” CTA.
                  </li>
                  <li>Wrote crisp, action-first copy.</li>
                </ul>
              </LabeledBlock>

              <LabeledBlock label="Trade-offs">
                <p>
                  We kept onboarding short to ship fast and measure impact.
                  Deeper personalization moved later.
                </p>
              </LabeledBlock>

              <LabeledBlock label="Results">
                <p>
                  Immediate drop-offs fell{" "}
                  <strong className="font-medium text-[#151515]">31%</strong>.
                  More students reached their first real practice session.
                </p>
              </LabeledBlock>

              <StepImagePair>
                <StepImage
                  src="/case-studies/sudostudy/old-getting-started-modal.png"
                  alt="Old SudoStudy ‘Getting Started’ modal"
                  caption="Old ‘Getting Started’ modal"
                  width={2324}
                  height={1160}
                />
                <StepImage
                  src="/case-studies/sudostudy/new-getting-started-modal.png"
                  alt="New SudoStudy ‘Getting Started’ modal"
                  caption="New ‘Getting Started’ modal"
                  width={2316}
                  height={1156}
                />
              </StepImagePair>
              <StepImagePair>
                <StepImage
                  src="/case-studies/sudostudy/old-onboarding-user-flow.png"
                  alt="Old SudoStudy onboarding user flow diagram"
                  caption="Old onboarding user flow"
                  width={1493}
                  height={346}
                  maxWidth="23.3125rem"
                />
                <StepImage
                  src="/case-studies/sudostudy/new-onboarding-user-flow.png"
                  alt="New SudoStudy onboarding user flow diagram"
                  caption="New onboarding user flow"
                  width={1040}
                  height={1088}
                  maxWidth="16.2367rem"
                />
              </StepImagePair>
              <figure className="mt-4 flex flex-col items-center gap-4 text-center text-[#5f5f5f] md:relative md:left-1/2 md:-translate-x-1/2 md:w-[min(100vw,80rem)]">
                <figcaption className="text-xs italic leading-[150%]">
                  Video walkthrough of onboarding design prototype
                </figcaption>
                <div
                  className="w-full overflow-clip rounded-2xl bg-[#e5e5e3]"
                  style={{
                    aspectRatio: "2 / 1",
                    border: "0.5px solid #c5deea",
                    boxShadow: "2px 0 17px -3px rgba(0, 0, 0, 0.14)",
                  }}
                >
                  <video
                    src="/case-studies/sudostudy/onboarding-walkthrough.mov"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                </div>
              </figure>
            </NumberedBet>
            </Reveal>

            <Reveal>
            <NumberedBet
              number={2}
              title="Make “what’s next” obvious - the Home reframe"
            >
              <LabeledBlock label="Problems">
                <p>
                  Home didn’t guide the next action. Students couldn’t see
                  progress or gaps.
                </p>
              </LabeledBlock>

              <LabeledBlock label="Decisions">
                <ul className="list-disc space-y-2 pl-6 marker:text-[#151515]/40">
                  <li>
                    Added Health Score (how often you answer correctly) and
                    Coverage Score (how much of a topic you’ve touched).
                  </li>
                  <li>
                    Surfaced Recommended Topics using those two signals.
                  </li>
                  <li>
                    Added a daily streak to encourage frequent, shorter
                    sessions.
                  </li>
                </ul>
              </LabeledBlock>

              <LabeledBlock label="Trade-offs">
                <p>
                  We deferred advanced recommendation tuning to focus on
                  activation and return usage first.
                </p>
              </LabeledBlock>

              <LabeledBlock label="Results">
                <p>
                  Students had a clear next step, and weekly users rose from{" "}
                  <strong className="font-medium text-[#151515]">1,280</strong>{" "}
                  to{" "}
                  <strong className="font-medium text-[#151515]">2,187</strong>
                  .
                </p>
              </LabeledBlock>

              <StepImagePair>
                <StepImage
                  src="/case-studies/sudostudy/old-home-dashboard.png"
                  alt="Old SudoStudy home dashboard"
                  caption="Old ‘Home Dashboard’"
                  width={2323}
                  height={1336}
                />
                <StepImage
                  src="/case-studies/sudostudy/new-home-dashboard.png"
                  alt="New SudoStudy home dashboard"
                  caption="New ‘Home Dashboard’"
                  width={2322}
                  height={1323}
                />
              </StepImagePair>
            </NumberedBet>
            </Reveal>

            <Reveal>
            <NumberedBet
              number={3}
              title="Reduce cognitive load - Practice mode, before & after"
            >
              <LabeledBlock label="Problems">
                <ul className="list-disc space-y-2 pl-6 marker:text-[#151515]/40">
                  <li>Competing CTAs distracted from the task.</li>
                  <li>No obvious exit from a session.</li>
                  <li>
                    Multi-select topics didn’t match real study behavior.
                  </li>
                  <li>
                    Redundant options added friction before the first
                    question.
                  </li>
                </ul>
              </LabeledBlock>

              <LabeledBlock label="Decisions">
                <ul className="list-disc space-y-2 pl-6 marker:text-[#151515]/40">
                  <li>
                    Added a clear ‘Exit practice’ control to restore a sense
                    of safety.
                  </li>
                  <li>
                    Put difficulty and topic choice first, in a simple
                    left-to-right flow.
                  </li>
                  <li>
                    Switched topic selection to single-select (radio) based on
                    interviews: one topic per session.
                  </li>
                  <li>
                    Used progressive disclosure. Secondary actions live behind
                    an options menu.
                  </li>
                  <li>
                    Kept the question area clean: answer → feedback → next.
                  </li>
                </ul>
              </LabeledBlock>

              <LabeledBlock label="Trade-offs">
                <p>
                  Single-select limits “batching,” but it aligns with how
                  students actually work and reduces choice paralysis. We
                  bookmarked multi-topic practice as a future advanced mode.
                </p>
              </LabeledBlock>

              <LabeledBlock label="Results">
                <p>
                  Students spent less time deciding and more time practicing,
                  and practice per user rose{" "}
                  <strong className="font-medium text-[#151515]">27%</strong>.
                </p>
              </LabeledBlock>

              <StepImagePair>
                <StepImage
                  src="/case-studies/sudostudy/old-practice-mode.png"
                  alt="Old SudoStudy practice mode screen"
                  caption="Old ‘Practice Mode’"
                  width={2319}
                  height={1155}
                />
                <StepImage
                  src="/case-studies/sudostudy/new-practice-mode.png"
                  alt="New SudoStudy practice mode screen"
                  caption="New ‘Practice Mode’"
                  width={2323}
                  height={1343}
                />
              </StepImagePair>
              <StepImagePair>
                <StepImage
                  src="/case-studies/sudostudy/old-subject-dashboard.png"
                  alt="Old SudoStudy subject dashboard"
                  caption="Old ‘Subject Dashboard’"
                  width={2376}
                  height={1414}
                />
                <StepImage
                  src="/case-studies/sudostudy/new-subject-dashboard.png"
                  alt="New SudoStudy subject dashboard"
                  caption="New ‘Subject Dashboard’"
                  width={2323}
                  height={1322}
                />
              </StepImagePair>
            </NumberedBet>
            </Reveal>
          </section>

          <Reveal>
          <section className="space-y-6">
            <SectionHeading>
              What didn’t work (and what I learned)
            </SectionHeading>
            <Prose>
              <p>
                The initial subject empty state CTA under-performed until I
                swapped a descriptive card for a clear primary button. Simple
                beats clever when users are anxious to start.
              </p>
            </Prose>

            <div className="flex flex-col gap-5 pt-2">
              <Image
                src="/case-studies/sudostudy/enter-practice-mode.svg"
                alt="Old ‘Enter practice mode’ card design"
                width={825}
                height={173}
                sizes="(max-width: 768px) 100vw, 56rem"
                className="h-auto w-full"
              />
              <Image
                src="/case-studies/sudostudy/start-practicing.svg"
                alt="New ‘Start practicing’ card design"
                width={825}
                height={173}
                sizes="(max-width: 768px) 100vw, 56rem"
                className="h-auto w-full"
              />
            </div>
          </section>
          </Reveal>

          <Reveal>
          <section className="space-y-8">
            <SectionHeading>Outcomes and measurement</SectionHeading>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              <ImpactBox
                value="+66.7%"
                label={
                  <>
                    WAU
                    <br />
                    (from 1,280 to 2,187)
                  </>
                }
              />
              <ImpactBox
                value="+27%"
                label="Sessions per user (practice mode usage)"
              />
              <ImpactBox
                value="-31%"
                label={
                  <>
                    In first-session
                    <br />
                    drop-off
                  </>
                }
              />
            </div>

            <LabeledBlock label="How I measured">
              <ul className="list-disc space-y-2 pl-6 marker:text-[#151515]/40">
                <li>
                  Post-release window: ~2–4 weeks, all active users.
                </li>
                <li>Baseline: the prior 2–4 weeks.</li>
                <li>
                  No major promos or unrelated product changes during this
                  period.
                </li>
              </ul>
            </LabeledBlock>
          </section>
          </Reveal>

          <Reveal>
          <section className="space-y-6">
            <SectionHeading>How I work</SectionHeading>
            <ul className="list-disc space-y-3 pl-6 text-base leading-7 text-[#151515]/80 marker:text-[#151515]/40">
              <li>
                Translate user signal into product bets with clear guardrails.
              </li>
              <li>
                Ship in small, measurable slices; instrument the next answer
                into each release.
              </li>
              <li>
                Keep copy, layout, and controls brutally simple, especially
                for first-run flows.
              </li>
              <li>
                Treat design as a team sport: I co-planned sprints and wrote
                user stories with acceptance criteria; handoffs were detailed
                and predictable.
              </li>
            </ul>
          </section>
          </Reveal>

          <Reveal>
          <section className="md:relative md:left-1/2 md:-translate-x-1/2 md:w-[min(100vw,80rem)]">
            <div className="rounded-lg bg-[#f8f8fd] px-6 py-10 sm:px-10 sm:py-12 lg:px-[11.875rem] lg:py-[4.375rem]">
              <div className="flex flex-col gap-[1.875rem]">
                <h3 className="text-[1.5rem] font-semibold leading-[1.3] text-[#151515]">
                  🤔 Reflections
                </h3>
                <div className="flex flex-col gap-6 text-base leading-7 text-[#333334] lg:grid lg:grid-cols-3 lg:gap-x-[3.5625rem] lg:gap-y-0">
                  <p>
                    This project reminded me that great UX isn’t just about
                    cleaner screens, it’s about building systems that support
                    users end-to-end.
                  </p>
                  <p>
                    Grounding every decision in research and real behavior
                    helped turn scattered features into a more focused, usable
                    learning experience.
                  </p>
                  <p>
                    Even small friction points can pile up, but thoughtful
                    design rooted in user needs makes a measurable difference.
                  </p>
                </div>
              </div>
            </div>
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

            <Reveal>
            <Link
              href="/case-study/parentify?from=other-case-studies"
              scroll={false}
              className="group block"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#e5e5e3]">
                <Image
                  src="/case-studies/cards/parentify.png"
                  alt="Parentify case study cover"
                  width={1600}
                  height={1200}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                />
              </div>
              <div className="mt-5 flex items-center gap-2">
                <Image
                  src="/logos/parentify.svg"
                  alt=""
                  width={24}
                  height={24}
                  aria-hidden="true"
                  className="h-6 w-6 object-contain"
                />
                <span className="text-sm font-medium text-[#151515]">
                  Parentify
                </span>
              </div>
              <h3 className="mt-4 text-xl font-medium tracking-tight">
                Building emotional intelligence with Parentify through
                culturally aware design
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#151515]/75">
                Parentify is a mobile app helping South Asian parents build
                emotional intelligence and strengthen family communication. I
                led UX strategy, research, and design for scenario-based
                learning, mood check-ins, and emotional resources. Early testers
                reported{" "}
                <strong className="font-bold text-[#151515]">
                  greater self-reflection
                </strong>{" "}
                and deeper parent-child conversations.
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
