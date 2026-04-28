export type OtherProject = {
  slug: string;
  brandName: string;
  brandLogo: string;
  title: string;
  description: string;
  coverImage: string;
  coverImageAlt: string;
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
    title: "Website design for a recruitment marketing platform",
    description:
      "Designed a scalable website for an AI-powered recruitment marketing platform.",
    coverImage: "/other-projects/gaia-1-website-design.avif",
    coverImageAlt:
      "Gaia recruitment marketing platform website on desktop and mobile",
  },
  {
    ...cover,
    slug: "freakn-fast-ios",
    brandName: "Freakn Fast",
    brandLogo: "/other-projects/FreaknFast_logo.svg",
    title: "Food delivery app for iOS",
    description:
      "Designed a fast and intuitive food ordering experience for iOS.",
    coverImage: "/other-projects/freakn-fast.avif",
    coverImageAlt: "Freakn Fast food delivery app on iPhone mockups",
  },
  {
    ...cover,
    slug: "smarta-work-web",
    brandName: "Smarta Work",
    brandLogo: "/other-projects/Smarta_Work_logo.svg",
    title: "Freelance marketplace web design",
    description:
      "Designed a streamlined freelance marketplace experience for the web.",
    coverImage: "/other-projects/smarta-work-web.avif",
    coverImageAlt: "Smarta Work freelance marketplace web dashboard screens",
  },
  {
    ...cover,
    slug: "fwiw-ios",
    brandName: "FWIW",
    brandLogo: "/other-projects/FWIW_logo.svg",
    title: "Survey application app for iOS",
    description:
      "Designed a clear and intuitive survey experience for an iOS application.",
    coverImage: "/other-projects/fwiw.avif",
    coverImageAlt: "FWIW survey application on iPhone mockups",
  },
  {
    ...cover,
    slug: "gaia-ebook",
    brandName: "Gaia",
    brandLogo: "/other-projects/Gaia_logo.svg",
    title: "Lead generation eBook design",
    description:
      "Designed a lead-gen eBook to educate prospects and support sales outreach.",
    coverImage: "/other-projects/gaia-2-ebook.avif",
    coverImageAlt: "Gaia lead generation eBook spread mockup",
  },
  {
    ...cover,
    slug: "chaashni-brand",
    brandName: "Chaashni",
    brandLogo: "/other-projects/Chaashni_logo.svg",
    title: "Chocolate brand identity & packaging",
    description: "Designed a culturally rooted identity and packaging system.",
    coverImage: "/other-projects/chaashni.avif",
    coverImageAlt: "Chaashni chocolate brand identity and cocoa imagery",
  },
  {
    ...cover,
    slug: "fundfluent-nda",
    brandName: "FundFluent",
    brandLogo: "/other-projects/FundFluent_logo.svg",
    title: "Funding platform design (NDA)",
    description:
      "Designed a funding platform to help SMEs find and manage funding.",
    coverImage: "/other-projects/fundfluent.avif",
    coverImageAlt: "FundFluent funding platform web design mockup",
  },
];

export function getOtherProjectBySlug(slug: string): OtherProject | undefined {
  return otherProjects.find((p) => p.slug === slug);
}
