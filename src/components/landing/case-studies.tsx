import Image from "next/image";
import Link from "next/link";
import { CardMedia } from "@/components/landing/card-media";
import { Reveal } from "@/components/landing/reveal";
import { displayFont } from "@/components/ui/display-font";
import { brandTint } from "@/lib/brand-tint";
import { MaskedChevron } from "@/components/ui/masked-chevron";
import { caseStudyCovers, type CardCover } from "@/data/case-study-covers";
import { otherProjects, type OtherProject } from "@/data/other-projects";
import { headlines } from "@/data/headlines";

type Metric = { value: string; label: string };

export type Study = {
  brandName: string;
  brandLogo: string;
  title: string;
  description: string;
  /** Headline results. Leave out for work that has no measured outcome. */
  metrics?: Metric[];
  href: string;
  /** Shape of the cover, so it isn't cropped. */
  shape: "4:3" | "2:1";
} & CardCover;

function fromProject(project: OtherProject): Study {
  return {
    brandName: project.brandName,
    brandLogo: project.brandLogo,
    title: project.title,
    description: project.description,
    href: `/projects/${project.slug}`,
    coverImage: project.coverImage,
    coverImageAlt: project.coverImageAlt,
    coverVideo: project.coverVideo,
    shape: "2:1",
  };
}

const GAIA_SLUG = "gaia-recruitment-site";

const gaia: Study[] = otherProjects
  .filter((project) => project.slug === GAIA_SLUG)
  .map((project) => ({
    ...fromProject(project),
    metrics: [
      { value: "3", label: "pilots signed in the first month" },
      { value: "63.6% to 14.2%", label: "drop in website bounce rate" },
    ],
  }));

const caseStudies: Study[] = [
  {
    brandName: "SudoStudy",
    brandLogo: "/logos/sudostudy-brand.svg",
    title: headlines.sudostudy,
    description:
      "I led the full product redesign, from research to UI, focusing on simplifying learning workflows.",
    metrics: [
      { value: "+70.9%", label: "weekly active users" },
      { value: "27%", label: "higher session usage per user" },
      { value: "31%", label: "drop in first-session exits" },
    ],
    href: "/case-study/sudostudy",
    ...caseStudyCovers.sudostudy,
    shape: "4:3",
  },
  {
    brandName: "UNATION",
    brandLogo: "/logos/unation-brand.svg",
    title: headlines.unation,
    description:
      "I led the creation of the Unity Design System, redesigned the event creation flow, shipped PWA versions of their apps, and launched a new revenue surface feature called “Experiences”.",
    metrics: [
      { value: "2x", label: "faster event publishing" },
      { value: "+18%", label: "cross-platform user engagement" },
      { value: "110", label: "“Experiences” sold within weeks" },
    ],
    href: "/case-study/unity",
    ...caseStudyCovers.unation,
    shape: "4:3",
  },
  ...gaia,
  {
    brandName: "Parentify",
    brandLogo: "/logos/parentify.svg",
    title: headlines.parentify,
    description:
      "I handled research, UI and testing on my own. Quizzes show how a child might feel instead of marking answers wrong, and mood check-ins let parents log several emotions at once. Early testers reported greater self-reflection and deeper parent-child conversations.",
    href: "/case-study/parentify",
    ...caseStudyCovers.parentify,
    shape: "4:3",
  },
];

const moreProjects = otherProjects
  .filter((project) => project.slug !== GAIA_SLUG)
  .map(fromProject);

/** Every card on the homepage, for other places that show a smaller version. */
export function getStudy(href: string): Study {
  const study = [...caseStudies, ...moreProjects].find((s) => s.href === href);
  if (!study) throw new Error(`No project card links to ${href}`);
  return study;
}

function Metrics({ metrics }: { metrics: Metric[] }) {
  return (
    <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-4 lg:mt-5 lg:gap-x-6 lg:gap-y-3">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="flex min-w-min flex-[1_1_6rem] flex-col-reverse justify-end lg:basis-[5.25rem]"
        >
          <dt className="mt-0.5 text-sm leading-[1.35] text-white/65 lg:text-[0.8125rem] lg:leading-[1.35]">
            {metric.label}
          </dt>
          <dd className="text-2xl leading-8 font-medium tracking-tight whitespace-nowrap lg:text-xl lg:leading-7 text-white">
            {metric.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Brand({ study }: { study: Study }) {
  return (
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
  );
}

/** The link stretches over the whole card, so the video's pause button can sit
    on top of it instead of inside it. */
function StudyLink({ study }: { study: Study }) {
  return (
    <Link
      href={study.href}
      className="after:absolute after:inset-0 after:z-10 after:rounded-[1.25rem] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-[#888FFF]"
    >
      {study.title}
    </Link>
  );
}

function ViewProject() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center gap-1 text-sm text-white/90 transition-colors group-hover:text-[#A5AAFF]"
    >
      View project
      <MaskedChevron
        direction="right"
        className="inline-block h-3.5 w-3.5 bg-current transition-transform duration-200 group-hover:translate-x-0.5"
      />
    </span>
  );
}

/**
 * On desktop, every card is the same: picture on the left, story on the right,
 * so several fit on one screen. Below that the picture sits on top, and
 * `compact` cards leave out the description to keep the page short.
 */
function StudyCard({ study, compact = false }: { study: Study; compact?: boolean }) {
  const shape = study.shape === "4:3" && !compact ? "aspect-[4/3]" : "aspect-[2/1]";
  return (
    <article
      style={brandTint(study.brandName)}
      className={`card home-card group relative rounded-[1.25rem] lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-7 lg:p-5 ${compact ? "flex h-full flex-col" : ""}`}
    >
      <CardMedia
        href={study.href}
        name={study.brandName}
        image={study.coverImage}
        imageAlt={study.coverImageAlt}
        video={study.coverVideo}
        shape={study.shape}
        className={`rounded-t-[1.25rem] lg:rounded-xl ${shape}`}
        sizes={
          compact
            ? "(max-width: 639px) 100vw, (max-width: 1023px) 400px, 320px"
            : "(max-width: 1023px) 100vw, 320px"
        }
        outlineOnDesktop
      />

      <div
        className={`lg:block lg:py-1 lg:pr-2 lg:pl-0 ${compact ? "flex flex-1 flex-col px-5 pt-4 pb-5" : "px-5 pt-5 pb-6 sm:px-8 sm:pt-7 sm:pb-8"}`}
      >
        <Brand study={study} />
        <h3
          className={`${displayFont.className} text-pretty text-white lg:mt-3 lg:mb-0 lg:font-sans! lg:text-xl lg:leading-[1.25] lg:font-medium! lg:tracking-[-0.015em] ${compact ? "mt-2.5 mb-4 text-[1.4375rem] leading-[1.18] tracking-[-0.005em]" : "mt-3 max-w-[40rem] text-[1.75rem] leading-[1.12] tracking-[-0.01em] sm:text-[2.25rem]"}`}
        >
          <StudyLink study={study} />
        </h3>
        <p
          className={`text-pretty lg:mt-2 lg:text-[0.9375rem] lg:text-white/65 ${compact ? "hidden leading-[1.5] lg:block" : "mt-3 max-w-[38rem] text-base leading-[1.5] text-white/70"}`}
        >
          {study.description}
        </p>
        {study.metrics ? <Metrics metrics={study.metrics} /> : null}
        <div className={`lg:mt-4 ${compact ? "mt-auto" : "mt-5"}`}>
          <ViewProject />
        </div>
      </div>
    </article>
  );
}

export function CaseStudies() {
  return (
    <div className="min-w-0">
      <section id="work" aria-labelledby="work-heading">
        <h2 id="work-heading" className="sr-only">
          Case studies
        </h2>
        <ul className="space-y-6 sm:space-y-8 lg:space-y-5">
          {caseStudies.map((study, index) => (
            <li key={study.href}>
              <Reveal immediate={index < 2} delay={index < 2 ? 100 : 0}>
                <StudyCard study={study} />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Project pages link back to this id. */}
      <section
        id="other-projects"
        aria-labelledby="other-projects-heading"
        className="pt-12 sm:pt-16 lg:pt-5"
      >
        <h2
          id="other-projects-heading"
          className="text-2xl font-medium tracking-tight lg:sr-only"
        >
          More projects
        </h2>
        <ul className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-0 lg:grid-cols-1">
          {moreProjects.map((study) => (
            <li key={study.href}>
              <Reveal className="h-full">
                <StudyCard study={study} compact />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
