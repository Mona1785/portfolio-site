import Image from "next/image";
import Link from "next/link";
import { landingPillCtaButtonClass } from "@/components/landing/pill-cta-button";
import { Reveal } from "@/components/landing/reveal";

type SideProject = {
  href?: string;
  title: string;
  description: string;
  coverImageAvif: string;
  coverImagePng: string;
  coverImageAlt: string;
};

const sideProjects: SideProject[] = [
  {
    href: "/side-projects/portfolio-site",
    title: "Designed and coded my portfolio website",
    description:
      "From design to code: building and launching my portfolio website from concept to live site.",
    coverImageAvif: "/side_projects/group-5766.avif",
    coverImagePng: "/side_projects/Group 5766.png",
    coverImageAlt: "Portfolio website shown on laptop and phone mockups",
  },
  {
    href: "/side-projects/love-of-type",
    title: "For the love of type",
    description:
      "An exploration of letterforms, spacing, and visual rhythm through bold typographic compositions.",
    coverImageAvif: "/side_projects/Love_of_type.avif",
    coverImagePng: "/side_projects/Love_of_type.png",
    coverImageAlt: "Love of Type side project cover",
  },
];

export function SideProjects() {
  return (
    <section
      id="side-projects"
      className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 md:px-10 md:pb-24"
    >
      <Reveal immediate delay={80}>
        <h2 className="mb-10 text-3xl font-medium tracking-tight sm:text-4xl">
          Side projects
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3 lg:gap-4">
        {sideProjects.map((project, index) => (
          <Reveal
            key={project.title}
            className="h-full min-h-0"
            delay={100 + index * 40}
          >
            {project.href ? (
              <Link
                href={project.href}
                className="group flex h-full min-h-0 flex-1 flex-col rounded-2xl"
              >
                <article className="flex h-full min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border-solid border-[0.2px] border-[#C8C8C8] bg-white">
                  <div className="relative aspect-[2/1] w-full shrink-0 overflow-hidden bg-[#e5e5e3]">
                    <Image
                      src={project.coverImagePng}
                      alt={project.coverImageAlt}
                      fill
                      sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 300px"
                      className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                      unoptimized
                    />
                  </div>
                  <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-6 pt-7 pb-[30px] sm:px-7 sm:pt-8">
                    <div className="flex min-h-0 min-w-0 flex-col gap-3 overflow-hidden">
                      <h3
                        title={project.title}
                        className="line-clamp-3 text-lg font-medium leading-snug tracking-tight text-[#151515]"
                      >
                        {project.title}
                      </h3>
                      <p
                        title={project.description}
                        className="line-clamp-3 text-base leading-7 text-[#151515]/75"
                      >
                        {project.description}
                      </p>
                    </div>
                    <div className="mt-auto shrink-0 pt-[20px]">
                      <span className={landingPillCtaButtonClass}>
                        View project
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ) : (
              <article className="group flex h-full min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border-solid border-[0.2px] border-[#C8C8C8] bg-white">
                <div className="relative aspect-[2/1] w-full shrink-0 overflow-hidden bg-[#e5e5e3]">
                  <Image
                    src={project.coverImagePng}
                    alt={project.coverImageAlt}
                    fill
                    sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 300px"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                    unoptimized
                  />
                </div>
                <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-6 pt-7 pb-[30px] sm:px-7 sm:pt-8">
                  <div className="flex min-h-0 min-w-0 flex-col gap-3 overflow-hidden">
                    <h3
                      title={project.title}
                      className="line-clamp-3 text-lg font-medium leading-snug tracking-tight text-[#151515]"
                    >
                      {project.title}
                    </h3>
                    <p
                      title={project.description}
                      className="line-clamp-3 text-base leading-7 text-[#151515]/75"
                    >
                      {project.description}
                    </p>
                  </div>
                  <div className="mt-auto shrink-0 pt-[20px]">
                    <span className={landingPillCtaButtonClass}>View project</span>
                  </div>
                </div>
              </article>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
