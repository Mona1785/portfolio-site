import type { OtherProjectStyleCardProps } from "@/components/landing/other-project-style-card";
import { otherProjects } from "@/data/other-projects";

/** Main case study cards (same order as home) for carousels. */
export const caseStudyCarouselCards: OtherProjectStyleCardProps[] = [
  {
    href: "/case-study/sudostudy",
    brandName: "SudoStudy",
    brandLogo: "/logos/sudostudy-brand.svg",
    title:
      "Redesigning SudoStudy; an AI-powered Ed-tech platform, to help students study smarter",
    description:
      "Led the full redesign from research to UI—stronger engagement, longer sessions, and fewer first-session exits.",
    coverImage: "/case-studies/cards/sudostudy.png",
    coverImageAlt: "SudoStudy case study cover",
    ctaLabel: "View project",
    headingMaxLines: 2,
  },
  {
    href: "/case-study/unity",
    brandName: "UNATION",
    brandLogo: "/logos/unation-brand.svg",
    title:
      "Solving fragmentation with the Unity Design System for UNATION; an event discovery platform",
    description:
      "Unity Design System, redesigned flows, PWAs, and Experiences—faster publishing, stronger engagement, and new revenue.",
    coverImage: "/case-studies/cards/unation.png",
    coverImageAlt: "UNATION case study cover",
    ctaLabel: "View project",
    headingMaxLines: 2,
  },
  {
    href: "/case-study/parentify",
    brandName: "Parentify",
    brandLogo: "/logos/parentify.svg",
    title:
      "Building emotional intelligence with Parentify through culturally aware design",
    description:
      "Scenario-based learning, mood check-ins, and culturally aware UX for stronger parent-child conversations.",
    coverImage: "/case-studies/cards/parentify.png",
    coverImageAlt: "Parentify case study cover",
    ctaLabel: "View project",
    headingMaxLines: 2,
  },
];

const sideProjectCarouselCards: OtherProjectStyleCardProps[] = [
  {
    href: "/side-projects/portfolio-site",
    brandName: "",
    brandLogo: "",
    hideBrand: true,
    title: "Designed and coded my portfolio website",
    description:
      "From design to code: building and launching my portfolio website from concept to live site.",
    coverImage: "/side_projects/Group 5766.png",
    coverImageAlt: "Portfolio website shown on laptop and phone mockups",
    ctaLabel: "View project",
  },
  {
    href: "/side-projects/love-of-type",
    brandName: "",
    brandLogo: "",
    hideBrand: true,
    title: "For the love of type",
    description:
      "An exploration of letterforms, spacing, and visual rhythm through bold typographic compositions.",
    coverImage: "/side_projects/Love_of_type.png",
    coverImageAlt: "Love of Type side project cover",
    ctaLabel: "View project",
  },
];

function otherProjectEntriesToCards(): OtherProjectStyleCardProps[] {
  return otherProjects.map((p) => ({
    href: `/projects/${p.slug}`,
    brandName: p.brandName,
    brandLogo: p.brandLogo,
    title: p.title,
    description: p.description,
    coverImage: p.coverImage,
    coverImageAlt: p.coverImageAlt,
    ctaLabel: "View project" as const,
  }));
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
    .map((p) => ({
      href: `/projects/${p.slug}`,
      brandName: p.brandName,
      brandLogo: p.brandLogo,
      title: p.title,
      description: p.description,
      coverImage: p.coverImage,
      coverImageAlt: p.coverImageAlt,
      ctaLabel: "View project" as const,
    }));

  return [...caseStudyCarouselCards, ...fromOtherProjects, ...sideProjectCarouselCards];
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
  return [...studies, ...otherProjectEntriesToCards(), ...sideProjectCarouselCards];
}
