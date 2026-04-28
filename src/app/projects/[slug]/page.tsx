import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SmoothScroll } from "@/components/landing/smooth-scroll";
import { BackToHomeSection } from "@/components/layout/back-to-home-section";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Reveal } from "@/components/landing/reveal";
import { GaiaRecruitmentSiteProject } from "@/components/projects/gaia-recruitment-site-project";
import { FreaknFastIOSProject } from "@/components/projects/freakn-fast-ios-project";
import { SmartaWorkWebProject } from "@/components/projects/smarta-work-web-project";
import { FwiwIOSProject } from "@/components/projects/fwiw-ios-project";
import { GaiaEbookProject } from "@/components/projects/gaia-ebook-project";
import { ChaashniBrandProject } from "@/components/projects/chaashni-brand-project";
import { FundfluentNdaProject } from "@/components/projects/fundfluent-nda-project";
import { getOtherProjectBySlug, otherProjects } from "@/data/other-projects";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return otherProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getOtherProjectBySlug(slug);
  if (!project) {
    return { title: "Project" };
  }
  return {
    title: `${project.title} | ${project.brandName}`,
    description: project.description,
  };
}

export default async function ProjectPlaceholderPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getOtherProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  if (slug === "gaia-recruitment-site") {
    return (
      <div id="top" className="bg-white text-[#151515]">
        <SmoothScroll />
        <SiteHeader />
        <GaiaRecruitmentSiteProject />
        <SiteFooter />
      </div>
    );
  }

  if (slug === "freakn-fast-ios") {
    return (
      <div id="top" className="bg-white text-[#151515]">
        <SmoothScroll />
        <SiteHeader />
        <FreaknFastIOSProject />
        <SiteFooter />
      </div>
    );
  }

  if (slug === "smarta-work-web") {
    return (
      <div id="top" className="bg-white text-[#151515]">
        <SmoothScroll />
        <SiteHeader />
        <SmartaWorkWebProject />
        <SiteFooter />
      </div>
    );
  }

  if (slug === "fwiw-ios") {
    return (
      <div id="top" className="bg-white text-[#151515]">
        <SmoothScroll />
        <SiteHeader />
        <FwiwIOSProject />
        <SiteFooter />
      </div>
    );
  }

  if (slug === "gaia-ebook") {
    return (
      <div id="top" className="bg-white text-[#151515]">
        <SmoothScroll />
        <SiteHeader />
        <GaiaEbookProject />
        <SiteFooter />
      </div>
    );
  }

  if (slug === "chaashni-brand") {
    return (
      <div id="top" className="bg-white text-[#151515]">
        <SmoothScroll />
        <SiteHeader />
        <ChaashniBrandProject />
        <SiteFooter />
      </div>
    );
  }

  if (slug === "fundfluent-nda") {
    return (
      <div id="top" className="bg-white text-[#151515]">
        <SmoothScroll />
        <SiteHeader />
        <FundfluentNdaProject />
        <SiteFooter />
      </div>
    );
  }

  return (
    <div id="top" className="bg-white text-[#151515]">
      <SmoothScroll />
      <SiteHeader />

      <main className="mx-auto w-full max-w-2xl px-5 py-16 sm:px-8 md:px-10 md:py-24">
        <Reveal immediate>
          <p className="text-sm font-medium text-[#151515]/60">
            {project.brandName}
          </p>
          <h1 className="mt-3 text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
            {project.title}
          </h1>
          <p className="mt-6 text-base leading-7 text-[#151515]/75">
            Full project write-up is coming soon. Thanks for your patience.
          </p>
          <Link
            href="/#other-projects"
            className="mt-10 inline-flex h-10 items-center justify-center rounded-full bg-[#151515] px-4 text-sm font-medium text-white transition hover:bg-black hover:text-[#888FFF] active:text-white active:font-bold"
          >
            Back to Other projects
          </Link>
        </Reveal>
      </main>

      <BackToHomeSection />

      <SiteFooter />
    </div>
  );
}
