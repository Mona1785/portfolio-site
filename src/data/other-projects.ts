import { headlines } from "@/data/headlines";

export type OtherProject = {
  slug: string;
  brandName: string;
  brandLogo: string;
  title: string;
  description: string;
  coverImage: string;
  coverImageAlt: string;
  /** Silent loop for the homepage card; coverImage should match its first frame. */
  coverVideo?: string;
  /** Intrinsic pixel size of coverImage (for layout / no cropping). */
  coverWidth: number;
  coverHeight: number;
};

/** Current AVIF exports share this canvas size (2:1). Update per asset if it changes. */
const cover = { coverWidth: 1512, coverHeight: 756 } as const;

export const otherProjects: OtherProject[] = [
  {
    ...cover,
    slug: "gaia-recruitment-site",
    brandName: "Gaia",
    brandLogo: "/other-projects/Gaia_logo.svg",
    coverWidth: 1280,
    coverHeight: 640,
    title: headlines.gaia,
    description:
      "I owned the design of the SaaS platform, the marketing site and a custom AI sales demo tool. I also managed the developers and mentored junior designers.",
    coverImage: "/other-projects/Gaia/gaia-loop-poster.jpg",
    coverImageAlt:
      "Gaia's recruitment dashboard, with its marketing website beside it",
    coverVideo: "/other-projects/Gaia/gaia-loop.mp4",
  },
  {
    ...cover,
    slug: "freakn-fast-ios",
    brandName: "Freakn Fast",
    brandLogo: "/other-projects/FreaknFast_logo.svg",
    coverWidth: 1280,
    coverHeight: 640,
    title: headlines.freaknFast,
    description:
      "I took the iOS app from pencil wireframes to working prototypes and developer-ready screens, with a style guide of reusable components.",
    coverImage: "/other-projects/Freakn_Fast/freakn-fast-loop-poster.jpg",
    coverImageAlt:
      "Freakn Fast on three phones: choosing a store, waiting for an order as a rider, and tracking a delivery",
    coverVideo: "/other-projects/Freakn_Fast/freakn-fast-loop.mp4",
  },
  {
    ...cover,
    slug: "smarta-work-web",
    brandName: "Smarta Work",
    brandLogo: "/other-projects/Smarta_Work_logo.svg",
    coverWidth: 1280,
    coverHeight: 640,
    title: headlines.smartaWork,
    description:
      "I designed the web platform’s key flows end to end, including account creation, guided profile setup, proposals with bids, and messaging with file sharing.",
    coverImage: "/other-projects/Smarta_Work/smarta-work-loop-poster.jpg",
    coverImageAlt: "Smarta Work landing page for finding freelance services",
    coverVideo: "/other-projects/Smarta_Work/smarta-work-loop.mp4",
  },
  {
    ...cover,
    slug: "fwiw-ios",
    brandName: "FWIW",
    brandLogo: "/other-projects/FWIW_logo.svg",
    coverWidth: 1280,
    coverHeight: 640,
    title: headlines.fwiw,
    description:
      "I designed the high-fidelity iOS screens, including onboarding, a daily poll, survey history and account pages.",
    coverImage: "/other-projects/FWIW/fwiw-loop-poster.jpg",
    coverImageAlt:
      "FWIW survey app on three iPhones: a hospitality survey, the survey list, and rewards",
    coverVideo: "/other-projects/FWIW/fwiw-loop.mp4",
  },
  {
    ...cover,
    slug: "fundfluent-nda",
    brandName: "FundFluent",
    brandLogo: "/other-projects/FundFluent_logo.svg",
    title: headlines.fundfluent,
    description:
      "I designed the funding search and filters, application workflows, and a secure data vault for documents. The details are under NDA.",
    coverImage: "/other-projects/fundfluent.avif",
    coverImageAlt: "FundFluent funding platform web design mockup",
  },
];

export function getOtherProjectBySlug(slug: string): OtherProject | undefined {
  return otherProjects.find((p) => p.slug === slug);
}
