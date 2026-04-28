import { BackToHomeSection } from "@/components/layout/back-to-home-section";
import { ProjectOtherProjectsCarousel } from "@/components/projects/project-other-projects-carousel";
import { getCaseStudyPageCarouselItems } from "@/data/other-projects-carousel";

type Props = {
  /** Case study route to omit from the strip (the page you are on). */
  omitCaseStudyHref: string;
};

export function CaseStudyOtherProjectsEnd({ omitCaseStudyHref }: Props) {
  return (
    <>
      <ProjectOtherProjectsCarousel
        items={getCaseStudyPageCarouselItems(omitCaseStudyHref)}
      />
      <BackToHomeSection />
    </>
  );
}
