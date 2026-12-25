import Image from "next/image";
import Link from "next/link";
import { CardVideo } from "@/components/landing/card-video";
import { Reveal } from "@/components/landing/reveal";
import { brandTint } from "@/lib/brand-tint";
import { MaskedChevron } from "@/components/ui/masked-chevron";
import { otherProjects, type OtherProject } from "@/data/other-projects";

type Metric = { value: string; label: string };

type Study = {
  brandName: string;
  brandLogo: string;
  title: string;
  description: string;
  /** Headline results. Leave out for work that has no measured outcome. */
  metrics?: Metric[];
  href: string;
  ctaLabel: "View case study" | "View project";
  image: string;
  imageAlt: string;
  /** Silent loop that plays over `image`, which should match its first frame. */
  video?: string;
  /** Shape of `image` and `video`, so neither is cropped. */
  shape: "4:3" | "2:1";
};

function fromProject(project: OtherProject): Study {
  return {
    brandName: project.brandName,
    brandLogo: project.brandLogo,
    title: project.title,
    description: project.description,
    href: `/projects/${project.slug}`,
    ctaLabel: "View project",
    image: project.coverImage,
    imageAlt: project.coverImageAlt,
    video: project.coverVideo,
    shape: "2:1",
  };
}

const GAIA_SLUG = "gaia-recruitment-site";

const gaia: Study[] = otherProjects
  .filter((project) => project.slug === GAIA_SLUG)
  .map((project) => ({
    ...fromProject(project),
    description:
      "I designed Gaia’s SaaS product end to end, then designed and launched its marketing site.",
    metrics: [
      { value: "3", label: "pilots signed in the first month" },
      { value: "63.6% to 14.2%", label: "drop in website bounce rate" },
    ],
    ctaLabel: "View case study",
  }));

const caseStudies: Study[] = [
  {
    brandName: "SudoStudy",
    brandLogo: "/logos/sudostudy-brand.svg",
    title:
      "Redesigning SudoStudy; an AI-powered Ed-tech platform, to help students study smarter",
    description:
      "I led the full product redesign, from research to UI, focusing on simplifying learning workflows.",
    metrics: [
      { value: "+70.9%", label: "weekly active users" },
      { value: "27%", label: "higher session usage per user" },
      { value: "31%", label: "drop in first-session exits" },
    ],
    href: "/case-study/sudostudy",
    ctaLabel: "View case study",
    image: "/case-studies/cards/sudostudy-loop-poster.jpg",
    imageAlt:
      "The redesigned SudoStudy Physics dashboard, with scores and recommended topics",
    video: "/case-studies/cards/sudostudy-loop.mp4",
    shape: "4:3",
  },
  {
    brandName: "UNATION",
    brandLogo: "/logos/unation-brand.svg",
    title:
      "Solving fragmentation with the Unity Design System for UNATION; an event discovery platform",
    description:
      "I led the creation of the Unity Design System, redesigned the event creation flow, shipped PWA versions of their apps, and launched a new revenue surface feature called “Experiences.”",
    metrics: [
      { value: "2x", label: "faster event publishing" },
      { value: "+18%", label: "cross-platform user engagement" },
      { value: "110", label: "“Experiences” sold within weeks" },
    ],
    href: "/case-study/unity",
    ctaLabel: "View case study",
    image: "/case-studies/cards/unation-loop-poster.jpg",
    imageAlt:
      "The Unity design system on desktop beside UNATION's redesigned create event screen on a phone",
    video: "/case-studies/cards/unation-loop.mp4",
    shape: "4:3",
  },
  ...gaia,
  {
    brandName: "Parentify",
    brandLogo: "/logos/parentify.svg",
    title:
      "Building emotional intelligence with Parentify through culturally aware design",
    description:
      "Parentify is a mobile app helping South Asian parents build emotional intelligence and strengthen family communication. I led UX strategy, research, and design. Early testers reported greater self-reflection and deeper parent-child conversations.",
    href: "/case-study/parentify",
    ctaLabel: "View case study",
    image: "/case-studies/cards/parentify-loop-poster.jpg",
    imageAlt:
      "The Parentify home screen, with a mood check-in and quizzes for parents",
    video: "/case-studies/cards/parentify-loop.mp4",
    shape: "4:3",
  },
];

const moreProjects = otherProjects
  .filter((project) => project.slug !== GAIA_SLUG)
  .map(fromProject);

function CardMedia({ study }: { study: Study }) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl bg-white/5 ${study.shape === "4:3" ? "aspect-[4/3]" : "aspect-[2/1]"}`}
    >
      <Image
        src={study.image}
        alt={study.imageAlt}
        fill
        sizes="(max-width: 640px) 100vw, 320px"
        className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
      />
      {study.video ? (
        <CardVideo src={study.video} name={study.brandName} outline={false} />
      ) : null}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]"
      />
    </div>
  );
}

function Metrics({ metrics }: { metrics: Metric[] }) {
  return (
    <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="flex min-w-min flex-[1_1_5.25rem] flex-col-reverse justify-end"
        >
          <dt className="mt-0.5 text-[0.8125rem] leading-[1.35] text-white/60">
            {metric.label}
          </dt>
          <dd className="text-xl leading-7 font-medium tracking-tight whitespace-nowrap text-white">
            {metric.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function StudyCard({ study }: { study: Study }) {
  return (
    <article
      style={brandTint(study.brandName)}
      className="glass-card group relative grid grid-cols-1 gap-5 rounded-[1.25rem] p-4 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] sm:items-center sm:gap-7 sm:p-5">
      <CardMedia study={study} />

      <div className="px-1 pb-2 sm:px-0 sm:py-1 sm:pr-2">
        <div className="flex items-center gap-2">
          <Image
            src={study.brandLogo}
            alt=""
            unoptimized
            width={20}
            height={20}
            className="h-5 w-5 object-contain"
          />
          <span className="text-sm text-white/70">{study.brandName}</span>
        </div>

        <h3 className="mt-3 text-xl leading-[1.25] font-medium tracking-[-0.015em] text-pretty text-white">
          {/* The link stretches over the whole card, so the video's pause
              button can sit on top of it instead of inside it. */}
          <Link
            href={study.href}
            className="after:absolute after:inset-0 after:z-10 after:rounded-[1.25rem] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-[#888FFF]"
          >
            {study.title}
          </Link>
        </h3>

        <p className="mt-2 text-[0.9375rem] leading-[1.5] text-pretty text-white/65">
          {study.description}
        </p>

        {study.metrics ? <Metrics metrics={study.metrics} /> : null}

        <span
          aria-hidden="true"
          className="mt-4 inline-flex items-center gap-1 text-sm text-white/90 transition-colors group-hover:text-[#888FFF]"
        >
          {study.ctaLabel}
          <MaskedChevron
            direction="right"
            className="inline-block h-3.5 w-3.5 bg-current transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </article>
  );
}

function StudyList({ id, studies }: { id?: string; studies: Study[] }) {
  return (
    <ul id={id} className="space-y-5">
      {studies.map((study, index) => (
        <li key={study.href}>
          <Reveal immediate={!id && index < 2} delay={index < 2 ? 100 : 0}>
            <StudyCard study={study} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function CaseStudies() {
  return (
    <section id="work" aria-labelledby="work-heading" className="min-w-0 space-y-5">
      <h2 id="work-heading" className="sr-only">
        Case studies
      </h2>
      <StudyList studies={caseStudies} />
      {/* Project pages link back to this id. */}
      <StudyList id="other-projects" studies={moreProjects} />
    </section>
  );
}
