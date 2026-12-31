import Image from "next/image";
import Link from "next/link";
import { CardVideo } from "@/components/landing/card-video";
import { getStudy, type Study } from "@/components/landing/case-studies";
import { IndustryPopover } from "@/components/landing/industry-popover";
import { displayFont } from "@/components/ui/display-font";
import { MaskedChevron } from "@/components/ui/masked-chevron";

/** Work without a project page, summed up in the pop-up instead. */
type Role = {
  company: string;
  /** Without a logo, the company’s name shows as text. `light` ones are drawn in white. */
  logo?: { src: string; width: number; height: number; light?: boolean };
  title: string;
  points: string[];
};

type Industry = { name: string } & ({ project: string } | { role: Role });

/** Industries of the companies and products Mona has designed for, strongest results first. */
const INDUSTRIES: Industry[] = [
  { name: "EdTech", project: "/case-study/sudostudy" },
  { name: "Recruitment and HR tech", project: "/projects/gaia-recruitment-site" },
  { name: "FinTech", project: "/projects/fundfluent-nda" },
  { name: "Events and entertainment", project: "/case-study/unity" },
  {
    name: "HealthTech and neurotechnology",
    role: {
      company: "Samphire Neuroscience",
      logo: { src: "/logos/samphire-full.svg", width: 129, height: 28, light: true },
      title: "Lead Product Designer",
      points: [
        "Designed AI-driven neurostimulation scheduling end to end, reaching 90% user adoption within 3 months.",
        "Defined a 6-month product roadmap and launched 8 features through AI-assisted prototyping.",
        "Improved content discovery, raising views per user by 31.6% and content completion by 53.7%.",
      ],
    },
  },
  {
    name: "Semiconductors",
    role: {
      company: "KLA",
      logo: { src: "/logos/kla.png", width: 86, height: 20, light: true },
      title: "User Experience Designer",
      points: [
        "Built a working prototype of a semiconductor inspection tool with Claude, for future usability testing.",
        "Ran UX audits and usability tests, and turned the findings into design improvements.",
        "Built scalable Figma components and patterns for consistency and easier engineering handoff.",
      ],
    },
  },
  {
    name: "Developer tools",
    role: {
      company: "GitStart",
      logo: { src: "/logos/gitstart.png", width: 116, height: 20 },
      title: "Founding Product Designer",
      points: [
        "Created the brand identity and first marketing website, contributing to a 35% increase in website traffic within three months.",
        "Designed an internal dashboard for managing clients and employees, used by over 1,000 people in its first year.",
        "Led product demo design that supported a successful funding from YC S19.",
      ],
    },
  },
  { name: "Parenting and family wellbeing", project: "/case-study/parentify" },
  { name: "Food delivery", project: "/projects/freakn-fast-ios" },
  { name: "Freelance marketplaces", project: "/projects/smarta-work-web" },
  {
    name: "Market research",
    role: {
      company: "IDEATE Innovation",
      logo: { src: "/logos/ideate.svg", width: 177, height: 20, light: true },
      title: "UX Research Fellowship",
      points: [
        "Investigated the barriers people with disabilities face when shopping for groceries.",
        "Designed accessible, inclusive solutions.",
      ],
    },
  },
];

function RoleSummary({ role }: { role: Role }) {
  const { logo } = role;
  return (
    <div className="p-5">
      {logo ? (
        <Image
          src={logo.src}
          alt={role.company}
          unoptimized={logo.src.endsWith(".svg")}
          width={logo.width}
          height={logo.height}
          loading="eager"
          style={{ width: logo.width, height: logo.height, opacity: 1 }}
          className={`${logo.light ? "logo-light" : "logo-on-dark"} object-contain object-left`}
        />
      ) : (
        <p className="text-lg leading-6 font-medium tracking-tight">{role.company}</p>
      )}
      <h3 className="mt-4 text-base leading-6 font-medium">{role.title}</h3>
      <ul className="mt-2 list-disc space-y-2 pl-4 text-sm leading-[1.45] text-pretty text-white/85 marker:text-white/50">
        {role.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </div>
  );
}

/** A small version of the project's card. */
function MiniCard({ study }: { study: Study }) {
  return (
    <article className="group relative p-3">
      <div
        className={`relative w-full overflow-hidden rounded-xl bg-white/5 ${study.shape === "4:3" ? "aspect-[2/1] sm:aspect-[4/3]" : "aspect-[2/1]"}`}
      >
        <Image
          src={study.coverImage}
          alt={study.coverImageAlt}
          fill
          loading="eager"
          sizes="320px"
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
        />
        {study.coverVideo ? (
          <CardVideo src={study.coverVideo} name={study.brandName} outline={false} />
        ) : null}
      </div>
      <div className="px-2 pt-3.5 pb-2">
        <div className="flex items-center gap-2">
          <Image
            src={study.brandLogo}
            alt=""
            unoptimized
            width={20}
            height={20}
            className="h-5 w-5 object-contain"
          />
          <span className="text-sm text-white/85">{study.brandName}</span>
        </div>
        <h3 className={`${displayFont.className} mt-2 text-[1.3125rem] leading-[1.18] text-pretty`}>
          <Link
            href={study.href}
            className="after:absolute after:inset-0 after:z-10 after:rounded-[1.25rem] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-[#888FFF]"
          >
            {study.title}
          </Link>
        </h3>
        <span
          aria-hidden="true"
          className="mt-3 inline-flex items-center gap-1 text-sm text-white/90 transition-colors group-hover:text-[#A5AAFF]"
        >
          View project
          <MaskedChevron
            direction="right"
            className="inline-block h-3.5 w-3.5 bg-current transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </article>
  );
}

export function Industries() {
  return (
    <section aria-labelledby="industries-heading">
      <h2 id="industries-heading" className="text-sm text-white/55">
        Industries I’ve worked with
      </h2>
      {/* One row to swipe on phones, so the work starts on the first screen. As
          wide as its longest name on desktop, so every pop-up opens clear of
          the other names. */}
      <ul className="industries-row -mx-5 flex gap-x-6 overflow-x-auto px-5 whitespace-nowrap sm:mx-0 sm:mt-3 sm:grid sm:gap-x-8 sm:gap-y-1 sm:overflow-visible sm:px-0 sm:whitespace-normal text-base leading-6 text-white/90 sm:grid-cols-2 lg:w-fit lg:grid-cols-1 lg:text-xs lg:leading-5">
        {INDUSTRIES.map((industry) => (
          <li key={industry.name}>
            <IndustryPopover name={industry.name}>
              {"project" in industry ? (
                <MiniCard study={getStudy(industry.project)} />
              ) : (
                <RoleSummary role={industry.role} />
              )}
            </IndustryPopover>
          </li>
        ))}
      </ul>
    </section>
  );
}
