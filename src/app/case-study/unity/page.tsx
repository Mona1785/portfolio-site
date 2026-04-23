import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { SmoothScroll } from "@/components/landing/smooth-scroll";
import { Reveal } from "@/components/landing/reveal";
import { InstantScrollTop } from "@/components/case-study/instant-scroll-top";
import {
  Divider,
  ImpactBox,
  LabeledBlock,
  Prose,
  SectionHeading,
  SubHeading,
} from "@/components/case-study/case-study-ui";

export const metadata: Metadata = {
  title: "Solving Fragmentation with the Unity Design System | UX Case Study",
  description:
    "A UX case study on the Unity Design System for UNATION, event creation, PWA rollout, and the Experiences revenue surface.",
};

function VideoFigure({
  caption,
  src,
}: {
  caption: string;
  src: string;
}) {
  return (
    <figure className="mt-4 flex flex-col items-center gap-4 text-center text-[#5f5f5f] md:relative md:left-1/2 md:-translate-x-1/2 md:w-[min(100vw,80rem)]">
      <figcaption className="text-xs italic leading-[150%]">{caption}</figcaption>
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

export default async function UnityCaseStudy({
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
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/case-studies/UNATION/unation-hero.svg"
            alt="UNATION Unity design system hero"
            width={1440}
            height={410}
            className="mx-auto block h-auto w-full max-w-[90rem]"
            decoding="async"
          />
        </div>
      </Reveal>

      <main className="mx-auto w-full max-w-4xl px-5 pb-16 pt-16 sm:px-8 md:px-10 md:pt-24">
        <article className="space-y-20">
          <Reveal immediate delay={150} as="header" className="space-y-10">
            <h1 className="text-[1.375rem] font-medium leading-[120%] tracking-tight text-balance sm:text-[2.5rem]">
              Solving fragmentation with the Unity Design System for UNATION;
              an event discovery platform
            </h1>

            <dl className="space-y-2 text-base leading-7 text-[#151515]">
              <div>
                <dt className="inline font-bold">Role: </dt>
                <dd className="inline">Product Design Lead</dd>
              </div>
            </dl>
            <div>
              <p className="text-base font-bold text-[#151515]">Business goals:</p>
              <ul className="mt-2 list-disc space-y-1 pl-6 marker:text-[#151515]/40">
                <li>Reduce friction in event creation flow</li>
                <li>Lift cross-platform engagement</li>
                <li>
                  Launch a new revenue surface; &lsquo;Experiences&rsquo;
                </li>
                <li>Reduce design/dev rework</li>
              </ul>
            </div>

            <div>
              <p className="text-base font-bold text-[#151515]">
                Business impact:
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-5 sm:grid-cols-3">
                <ImpactBox
                  value="2x"
                  label="Faster event creation & lesser support tickets"
                />
                <ImpactBox
                  value="+18%"
                  label="Engagement across web/iOS/Android"
                />
                <ImpactBox
                  value="110"
                  label={
                    <>
                      &lsquo;Experiences&rsquo; sold in first week of launch
                    </>
                  }
                />
              </div>
            </div>

            <p className="text-base leading-7 text-[#151515]/80">
              Unity design system adopted by design and engineering, cutting
              rework, speeding handoff, and quicker QA.
            </p>
          </Reveal>

          <Divider />

          <Reveal>
            <section className="space-y-6">
              <div className="text-base leading-[160%] text-[#151515]">
                <p>
                  Most creators built events on their phones. The creation
                  screen had become a single, endless form.
                </p>
                <p className="mt-6">
                  New fields kept being bolted on. No progress indicator.
                  Confusing links out to other pages.
                </p>
                <p className="mt-6">
                  People abandoned drafts or opened support tickets. Our local
                  community managers confirmed the pain.
                </p>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="space-y-6">
              <SectionHeading>What I walked into</SectionHeading>
              <ul className="list-disc space-y-4 pl-6 text-base leading-7 text-[#151515]/80 marker:text-[#151515]/40">
                <li>
                  Fragmentation everywhere. Multiple designers over time, no
                  shared tokens, inconsistent components across web, iOS, and
                  Android. Disorganized Figma files. Hard to scale, hard to hand
                  off.
                </li>
                <li>
                  Event creation caused cognitive overload. Long form. Unclear
                  navigation. No accessibility guardrails. Users dropped midway.
                </li>
                <li>
                  Slow delivery. Higher support/design overhead. Lower trust and
                  engagement.
                </li>
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-2xl font-normal leading-[120%] text-[#151515] sm:text-[2rem]">
                The bet:
                <br />
                If we unify the system and redesign event creation around
                progressive disclosure and clear copy, creators will finish
                faster and number to support tickets will decrease.
              </h2>
            </section>
          </Reveal>

          <Reveal>
            <section className="space-y-4">
              <SectionHeading>My role and how we worked</SectionHeading>
              <Prose>
                <p>
                  I led research, IA, UI, prototypes, and dev handoff. Weekly
                  design reviews with PM (and often the CTO). Mid-sprint
                  check-ins with engineers to spot blockers early. I also helped
                  write user stories to keep delivery smooth.
                </p>
              </Prose>
            </section>
          </Reveal>

          <Reveal>
            <section className="space-y-6">
              <SectionHeading>Evidence that shaped the plan</SectionHeading>
              <Prose>
                <p>
                  With limited budget, I ran a heuristic evaluation and held
                  stakeholder interviews with developers, marketers, and City
                  Leads (community managers). Interviews surfaced the creation
                  flow as the most painful area. We used those insights to drive
                  the roadmap and to define success: faster creation, fewer
                  questions, clearer handoffs.
                </p>
              </Prose>

              <figure className="mt-[4.0625rem] flex flex-col items-center gap-4 text-center text-[#5f5f5f] md:relative md:left-1/2 md:-translate-x-1/2 md:w-[min(100vw,80rem)]">
                <figcaption className="text-xs italic leading-[150%]">
                  Research synthesis
                </figcaption>
                <Image
                  src="/case-studies/UNATION/research-synthesis.png"
                  alt="Research synthesis board with notes and diagrams"
                  width={3200}
                  height={2024}
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="h-auto w-full"
                />
              </figure>
            </section>
          </Reveal>

          <Reveal>
            <section className="space-y-10">
              <SubHeading>
                Unity Design System - the foundation
              </SubHeading>

              <LabeledBlock label="What I shipped">
                <ul className="list-disc space-y-2 pl-6 marker:text-[#151515]/40">
                  <li>
                    Tokens: brand, text, background, status colors; typography;
                    iconography.
                  </li>
                  <li>
                    Components: alerts, buttons, forms, dropdowns, search, grid
                    system; platforms organized by Desktop/iOS/Android.
                  </li>
                  <li>
                    Documentation & governance: published on ZeroHeight
                    with guidance and examples; aligned with engineers; updates
                    in Figma reflected in docs.
                  </li>
                </ul>
              </LabeledBlock>

              <LabeledBlock label="Why it mattered">
                <p>
                  Unity reduced inconsistency, sped up handoffs, and gave the
                  team one place to find the current pattern. (The design and dev
                  teams called out the improvement in day-to-day feedback.)
                </p>
              </LabeledBlock>

              <VideoFigure
                caption="Video walkthrough of the Unity design system prototype"
                src="/case-studies/UNATION/unity-design-system-walkthrough.mp4"
              />
            </section>
          </Reveal>

          <Reveal>
            <section className="space-y-10">
              <SubHeading>
                Event creation - from endless form to guided steps
              </SubHeading>

              <div>
                <p className="text-base font-bold text-[#151515]">Before</p>
                <p className="mt-3 text-base leading-7 text-[#151515]/80">
                  A single, very long scroll with many fields and dead-end
                  links. Hard to know how much was left. No progress. High
                  drop-off.
                </p>
              </div>

              <figure className="mt-4 flex flex-col items-center gap-4 text-center text-[#5f5f5f] md:relative md:left-1/2 md:-translate-x-1/2 md:w-[min(100vw,80rem)]">
                <figcaption className="text-xs italic leading-[150%]">
                  Old single page event form
                </figcaption>
                <Image
                  src="/case-studies/UNATION/old-single-page-event-form.png"
                  alt="Old single-page UNATION event creation form"
                  width={3200}
                  height={2078}
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="h-auto w-full"
                />
              </figure>

              <figure className="mt-4 flex flex-col items-center gap-4 text-center text-[#5f5f5f] md:relative md:left-1/2 md:-translate-x-1/2 md:w-[min(100vw,80rem)]">
                <figcaption className="text-xs italic leading-[150%]">
                  Paper mockups of main screens and &lsquo;create an event&rsquo;
                  flow
                </figcaption>
                <Image
                  src="/case-studies/UNATION/paper-mockups-create-event-flow.png"
                  alt="Paper mockups of main screens and create an event flow"
                  width={3200}
                  height={1510}
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="h-auto w-full"
                />
              </figure>

              <div>
                <p className="text-base font-bold text-[#151515]">After</p>
                <p className="mt-3 text-base leading-7 text-[#151515]/80">
                  A guided flow with a top stepper, better microcopy, fewer
                  required fields, and progressive disclosure so creators only
                  see what&apos;s needed now. Accessibility fixes by default.
                </p>
              </div>

              <VideoFigure
                caption="Video walkthrough of the &lsquo;create event flow&rsquo; prototype"
                src="/case-studies/UNATION/create-event-flow-prototype.mp4"
              />

              <div>
                <p className="text-base font-bold text-[#151515]">
                  What didn&apos;t work first
                </p>
                <p className="mt-3 text-base leading-7 text-[#151515]/80">
                  Our first redesign used collapsible horizontal cards without a
                  progress indicator. Users found it overwhelming, so I pivoted
                  to the stepper model.
                </p>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="space-y-4">
              <SectionHeading>PWA and cross-platform consistency</SectionHeading>
              <Prose>
                <p>
                  To reach creators on the go and reduce cost, we shipped a PWA
                  and updated iOS/Android apps to the Unity system so the event
                  creation flow feels the same on phone and desktop. This
                  resulted in 18% lift in engagement in the post-launch window.
                </p>
              </Prose>
            </section>
          </Reveal>

          <Reveal>
            <section className="space-y-4">
              <SectionHeading>
                A new revenue surface: &lsquo;Experiences&rsquo;
              </SectionHeading>
              <Prose>
                <p>
                  I also designed Experiences: curated, multi-activity offerings
                  distinct from one-off events. The first weeks saw 110 sales,
                  validating demand and the system&apos;s flexibility.
                </p>
              </Prose>
            </section>
          </Reveal>

          <Reveal>
            <section className="space-y-8">
              <SectionHeading>Outcomes and measurement</SectionHeading>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <ImpactBox
                  value="2x"
                  label="Faster event creation & lesser support tickets"
                />
                <ImpactBox
                  value="+18%"
                  label="Engagement across web/iOS/Android"
                />
                <ImpactBox
                  value="110"
                  label={
                    <>
                      &lsquo;Experiences&rsquo; sold in first week of launch
                    </>
                  }
                />
              </div>
              <p className="text-base leading-7 text-[#151515]/80">
                Unity design system adopted by design and engineering, cutting
                rework, speeding handoff, and quicker QA.
              </p>
              <LabeledBlock label="How I measured">
                <ul className="list-disc space-y-2 pl-6 marker:text-[#151515]/40">
                  <li>
                    Post-release window: ~2-4 weeks, all active users.
                  </li>
                  <li>Baseline: the prior 2-4 weeks.</li>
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
                  Pick the highest-leverage bottleneck, instrument it, and ship
                  in small slices.
                </li>
                <li>
                  Design systems before features when inconsistency is the root
                  cause.
                </li>
                <li>
                  Keep language simple. Make progress visible. Default to
                  accessible patterns.
                </li>
                <li>
                  Bring engineering in early; write acceptance criteria with
                  PMs; reduce back-and-forth.
                </li>
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <SectionHeading>Testimonial</SectionHeading>

              <div className="mt-6 flex items-start gap-4 sm:mt-8 sm:gap-5">
                <Image
                  src="/case-studies/UNATION/lucas-greg-milano.png"
                  alt="Lucas Greg Milano"
                  width={240}
                  height={240}
                  className="h-16 w-16 shrink-0 rounded-full object-cover sm:h-[4.5rem] sm:w-[4.5rem]"
                />
                <div className="min-w-0 pt-0.5">
                  <p className="text-lg font-bold leading-tight text-[#151515] sm:text-xl">
                    Lucas Greg Milano
                  </p>
                  <p className="mt-0.5 text-sm font-normal leading-snug text-[#5f5f5f] sm:text-base">
                    Product Manager
                  </p>
                </div>
              </div>

              <blockquote className="m-0 mt-10 max-w-none text-left text-base leading-[1.65] font-normal italic text-[#151515] sm:mt-14 sm:text-lg sm:leading-[1.6]">
                <p>
                  &ldquo;Momina is a truly spectacular product designer. She has
                  in-depth knowledge and passion for an intuitive user experience
                  and has very advanced UI skills, always keeping up with design
                  trends. She has also been a great team member, with great
                  communication, reliability and consistently evolving her skillset.
                </p>
                <p className="mt-5 sm:mt-6">
                  Momina&apos;s attention detail, user empathy and product instincts
                  helped us develop an entire brand identity and design system for
                  our product. She is an invaluable asset to any product team that
                  values aesthetics and first-class design 🙌.&rdquo;
                </p>
              </blockquote>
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
