import type { Metadata } from "next";
import { caseStudyCovers } from "@/data/case-study-covers";
import { otherProjects } from "@/data/other-projects";

export const SITE_URL = "https://www.hello-mona.com";
export const SITE_NAME = "Momina Rehman";

/** Added to the end of every page title except the homepage's. */
export const TITLE_TEMPLATE = `%s | ${SITE_NAME}`;

/**
 * What search results and shared links show for each page. Search results cut
 * titles at about 60 characters, including " | Momina Rehman", and descriptions
 * at about 160. The headline on the page itself lives in headlines.ts.
 */
type PageSeo = {
  title: string;
  description: string;
  /** Picture for shared links. JPEG, because many apps can't show AVIF. */
  image?: { url: string; alt: string };
};

export const HOME_SEO: PageSeo = {
  title: "Momina Rehman | Product Designer & UX/UI Designer",
  description:
    "Momina Rehman (Mona) is a product designer and UX/UI designer with 8+ years’ experience across SaaS, AI, EdTech, HealthTech and FinTech. See her case studies.",
};

function projectImage(slug: string): PageSeo["image"] {
  const project = otherProjects.find((p) => p.slug === slug);
  if (!project) throw new Error(`No project is called ${slug}`);
  return { url: project.coverImage, alt: project.coverImageAlt };
}

function caseStudyImage(name: keyof typeof caseStudyCovers): PageSeo["image"] {
  const { coverImage, coverImageAlt } = caseStudyCovers[name];
  return { url: coverImage, alt: coverImageAlt };
}

/** Every page except the homepage. The sitemap lists these too. */
export const PAGE_SEO: Record<string, PageSeo> = {
  "/case-study/sudostudy": {
    title: "SudoStudy UX Case Study: EdTech Redesign",
    description:
      "How product designer Momina Rehman redesigned SudoStudy, an AI-powered EdTech platform, and grew weekly active users by 70.9%. Research, UX and UI.",
    image: caseStudyImage("sudostudy"),
  },
  "/case-study/unity": {
    title: "UNATION Case Study: Design System & UX",
    description:
      "How product designer Momina Rehman led the Unity Design System at UNATION and made creating an event 2x faster, lifting engagement by 18%.",
    image: caseStudyImage("unation"),
  },
  "/case-study/parentify": {
    title: "Parentify UX Case Study: Parenting App",
    description:
      "UX case study by product designer Momina Rehman: user research, UI design and testing for a parenting app that helps South Asian families talk about feelings.",
    image: caseStudyImage("parentify"),
  },
  "/projects/gaia-recruitment-site": {
    title: "Gaia: AI Recruitment SaaS Product Design",
    description:
      "Product design for Gaia, an AI recruitment platform, by Momina Rehman: SaaS dashboard, sales demo tool and a website that cut bounce rate to 14.2%.",
    image: projectImage("gaia-recruitment-site"),
  },
  "/projects/freakn-fast-ios": {
    title: "Freakn Fast: Food Delivery App UX/UI",
    description:
      "UX/UI design for Freakn Fast, an iOS food delivery app, by product designer Momina Rehman: wireframes, customer and rider prototypes, and a style guide.",
    image: projectImage("freakn-fast-ios"),
  },
  "/projects/smarta-work-web": {
    title: "Smarta Work: Freelance Marketplace UX/UI",
    description:
      "UX/UI design for Smarta Work, a freelance marketplace, by product designer Momina Rehman: account setup, job posting, proposals and messaging.",
    image: projectImage("smarta-work-web"),
  },
  "/projects/fwiw-ios": {
    title: "FWIW: Survey & Rewards iOS App UI Design",
    description:
      "UI design for FWIW, an iOS app that rewards people for answering surveys, by product designer Momina Rehman: onboarding, daily polls and rewards.",
    image: projectImage("fwiw-ios"),
  },
  "/projects/fundfluent-nda": {
    title: "FundFluent: FinTech Platform UX/UI Design",
    description:
      "UX/UI design for FundFluent, a FinTech platform that helps small businesses find funding, by product designer Momina Rehman: search, applications and data vault.",
    image: {
      url: "/other-projects/fundfluent-share.jpg",
      alt: "FundFluent funding platform web design mockup",
    },
  },
  "/privacy-policy": {
    title: "Privacy policy",
    description:
      "What Momina Rehman’s portfolio collects about visitors, why, and how to change your cookie choice.",
  },
};

function toMetadata(path: string, seo: PageSeo, title: Metadata["title"], fullTitle: string): Metadata {
  return {
    title,
    description: seo.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_GB",
      url: path,
      title: fullTitle,
      description: seo.description,
      ...(seo.image && { images: [seo.image] }),
    },
    twitter: { card: "summary_large_image" },
  };
}

export const homeMetadata = toMetadata(
  "/",
  HOME_SEO,
  { absolute: HOME_SEO.title },
  HOME_SEO.title,
);

export function pageMetadata(path: string): Metadata {
  const seo = PAGE_SEO[path];
  if (!seo) throw new Error(`Add ${path} to PAGE_SEO in src/data/seo.ts`);
  return toMetadata(path, seo, seo.title, TITLE_TEMPLATE.replace("%s", seo.title));
}

/** Tells search engines who the site is about, in a form they can read. */
export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: ["Hello Mona", "hello-mona.com"],
      inLanguage: "en-GB",
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: `${SITE_URL}/`,
      name: HOME_SEO.title,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Momina Rehman",
        alternateName: "Mona",
        jobTitle: "Product Designer",
        description: HOME_SEO.description,
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/mona.avif`,
        sameAs: ["https://www.linkedin.com/in/mominarehman/"],
        knowsAbout: [
          "Product design",
          "UX design",
          "UI design",
          "User research",
          "Design systems",
          "Prototyping",
          "Usability testing",
        ],
      },
    },
  ],
};
