import Image from "next/image";
import Link from "next/link";
import React from "react";
import { CardVideo } from "@/components/landing/card-video";
import { landingPillCtaButtonClass } from "@/components/landing/pill-cta-button";
import { Reveal } from "@/components/landing/reveal";

type Study = {
  brandName: string;
  brandLogo: string;
  title: string;
  body: React.ReactNode;
  href: string;
  external?: boolean;
  image: string;
  imageAlt: string;
  /** Silent loop that plays over `image`, which should match its first frame. */
  video?: string;
};

const studies: Study[] = [
  {
    brandName: "SudoStudy",
    brandLogo: "/logos/sudostudy-brand.svg",
    title:
      "Redesigning SudoStudy; an AI-powered Ed-tech platform, to help students study smarter",
    body: (
      <>
        I led the full product redesign, from research to UI, focusing on
        simplifying learning workflows. The result was{" "}
        <strong className="font-bold text-[#151515]">+70.9%</strong> weekly
        active users,{" "}
        <strong className="font-bold text-[#151515]">27%</strong> higher session
        usage per user, and a{" "}
        <strong className="font-bold text-[#151515]">31%</strong> drop in
        first-session exits.
      </>
    ),
    href: "/case-study/sudostudy",
    image: "/case-studies/cards/sudostudy-loop-poster.jpg",
    imageAlt:
      "The redesigned SudoStudy Physics dashboard, with scores and recommended topics",
    video: "/case-studies/cards/sudostudy-loop.mp4",
  },
  {
    brandName: "UNATION",
    brandLogo: "/logos/unation-brand.svg",
    title:
      "Solving fragmentation with the Unity Design System for UNATION; an event discovery platform",
    body: (
      <>
        I led the creation of the Unity Design System, redesigned the event
        creation flow, shipped PWA versions of their apps, and launched a new
        revenue surface feature called “Experiences.” The result was{" "}
        <strong className="font-bold text-[#151515]">2x</strong> faster event
        publishing,{" "}
        <strong className="font-bold text-[#151515]">+18%</strong> in
        cross-platform user engagement, and{" "}
        <strong className="font-bold text-[#151515]">110</strong> “Experiences”
        sold within weeks of launch.
      </>
    ),
    href: "/case-study/unity",
    image: "/case-studies/cards/unation-loop-poster.jpg",
    imageAlt:
      "The Unity design system on desktop beside UNATION's redesigned create event screen on a phone",
    video: "/case-studies/cards/unation-loop.mp4",
  },
  {
    brandName: "Parentify",
    brandLogo: "/logos/parentify.svg",
    title:
      "Building emotional intelligence with Parentify through culturally aware design",
    body: (
      <>
        Parentify is a mobile app helping South Asian parents build emotional
        intelligence and strengthen family communication. I led UX strategy,
        research, and design for scenario-based learning, mood check-ins, and
        emotional resources. Early testers reported{" "}
        <strong className="font-bold text-[#151515]">
          greater self-reflection
        </strong>{" "}
        and deeper parent-child conversations.
      </>
    ),
    href: "/case-study/parentify",
    image: "/case-studies/cards/parentify-loop-poster.jpg",
    imageAlt:
      "The Parentify home screen, with a mood check-in and quizzes for parents",
    video: "/case-studies/cards/parentify-loop.mp4",
  },
];

function BrandChip({ logo, name }: { logo: string; name: string }) {
  return (
    <div className="flex items-center gap-2">
      <Image
        src={logo}
        alt=""
        unoptimized={logo.endsWith(".svg")}
        width={24}
        height={24}
        aria-hidden="true"
        className="h-6 w-6 object-contain"
      />
      <span className="text-sm font-medium text-[#151515]">{name}</span>
    </div>
  );
}

function CardMedia({ study }: { study: Study }) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#e5e5e3]">
      <Image
        src={study.image}
        alt={study.imageAlt}
        width={1600}
        height={1200}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
      />
      {study.video && <CardVideo src={study.video} name={study.brandName} />}
    </div>
  );
}

function CaseStudyCard({
  study,
  imageOnRight,
}: {
  study: Study;
  imageOnRight: boolean;
}) {
  // The title's link stretches over the whole card, so the video's pause
  // button can sit on top of it instead of inside it.
  const linkClass = "after:absolute after:inset-0 after:z-10";

  return (
    <article className="group relative grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
      <div className={`${imageOnRight ? "md:order-2" : "md:order-1"}`}>
        <CardMedia study={study} />
      </div>

      <div className={`${imageOnRight ? "md:order-1" : "md:order-2"}`}>
        <BrandChip logo={study.brandLogo} name={study.brandName} />
        <h3 className="mt-4 text-2xl leading-tight font-medium tracking-tight sm:text-3xl">
          {study.external ? (
            <a
              href={study.href}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {study.title}
            </a>
          ) : (
            <Link href={study.href} className={linkClass}>
              {study.title}
            </Link>
          )}
        </h3>
        <p className="mt-4 max-w-xl text-base leading-7 text-[#151515]/75">
          {study.body}
        </p>
        <span
          className={`mt-6 ${landingPillCtaButtonClass} group-hover:border-[#1A25C5] group-hover:text-[#1A25C5]`}
        >
          View case study
        </span>
      </div>
    </article>
  );
}

export function CaseStudies() {
  return (
    <section
      id="work"
      className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:px-10"
    >
      <Reveal immediate delay={150}>
        <h2 className="mb-10 text-3xl font-medium tracking-tight sm:text-4xl">
          Case studies
        </h2>
        {studies.length > 0 && (
          <CaseStudyCard study={studies[0]} imageOnRight={false} />
        )}
      </Reveal>

      <div className="mt-16 space-y-16 md:mt-24 md:space-y-24">
        {studies.slice(1).map((study, index) => (
          <Reveal key={study.brandName}>
            <CaseStudyCard
              study={study}
              imageOnRight={(index + 1) % 2 === 1}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
