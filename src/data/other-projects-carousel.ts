import type { OtherProjectStyleCardProps } from "@/components/landing/other-project-style-card";
import { caseStudyCovers } from "@/data/case-study-covers";
import { otherProjects, type OtherProject } from "@/data/other-projects";
import { headlines } from "@/data/headlines";

/** Main case study cards (same order as home) for carousels. */
export const caseStudyCarouselCards: OtherProjectStyleCardProps[] = [
  {
    href: "/case-study/sudostudy",
    brandName: "SudoStudy",
    brandLogo: "/logos/sudostudy-brand.svg",
    title: headlines.sudostudy,
    description:
      "Led the full redesign from research to UI – stronger engagement, longer sessions, and fewer first-session exits.",
    ...caseStudyCovers.sudostudy,
    coverShape: "4:3",
  },
  {
    href: "/case-study/unity",
    brandName: "UNATION",
    brandLogo: "/logos/unation-brand.svg",
    title: headlines.unation,
    description:
      "Unity Design System, redesigned flows, PWAs, and Experiences – faster publishing, stronger engagement, and new revenue.",
    ...caseStudyCovers.unation,
    coverShape: "4:3",
  },
  {
    href: "/case-study/parentify",
    brandName: "Parentify",
    brandLogo: "/logos/parentify.svg",
    title: headlines.parentify,
    description:
      "I handled research, UI and testing on my own. Quizzes show how a child might feel instead of marking answers wrong, and mood check-ins let parents log several emotions at once. Early testers reported greater self-reflection and deeper parent-child conversations.",
    ...caseStudyCovers.parentify,
    coverShape: "4:3",
  },
];

function projectToCard(project: OtherProject): OtherProjectStyleCardProps {
  return {
    href: `/projects/${project.slug}`,
    brandName: project.brandName,
    brandLogo: project.brandLogo,
    title: project.title,
    description: project.description,
    coverImage: project.coverImage,
    coverImageAlt: project.coverImageAlt,
    coverVideo: project.coverVideo,
    coverShape: "2:1",
  };
}

/** Gaia project page: all three case studies + other projects except the Gaia site page. */
export function getGaiaRecruitmentSiteCarouselItems(): OtherProjectStyleCardProps[] {
  return getOtherProjectPageCarouselItems("gaia-recruitment-site");
}

/**
 * Other-project pages: all case studies + every other project except the current page.
 */
export function getOtherProjectPageCarouselItems(
  omitOtherProjectSlug: string,
): OtherProjectStyleCardProps[] {
  const fromOtherProjects = otherProjects
    .filter((p) => p.slug !== omitOtherProjectSlug)
    .map(projectToCard);

  return [...caseStudyCarouselCards, ...fromOtherProjects];
}

/**
 * Case study pages: other two case studies + every other-project card.
 * @param omitCaseStudyHref — e.g. `/case-study/unity` to omit the UNATION card on that page.
 */
export function getCaseStudyPageCarouselItems(
  omitCaseStudyHref: string,
): OtherProjectStyleCardProps[] {
  const studies = caseStudyCarouselCards.filter(
    (c) => c.href !== omitCaseStudyHref,
  );
  return [...studies, ...otherProjects.map(projectToCard)];
}
