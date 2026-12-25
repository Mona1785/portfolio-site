import { OtherProjectStyleCard } from "@/components/landing/other-project-style-card";
import { Reveal } from "@/components/landing/reveal";
import { otherProjects } from "@/data/other-projects";

export function OtherProjects() {
  return (
    <section
      id="other-projects"
      className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:px-10 md:py-24"
    >
      <Reveal immediate delay={100}>
        <h2 className="mb-10 text-3xl font-medium tracking-tight sm:text-4xl">
          Other projects
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3 lg:gap-4">
        {otherProjects.map((project, index) => (
          <Reveal
            key={project.slug}
            className="h-full min-h-0"
            delay={120 + index * 40}
          >
            <OtherProjectStyleCard
              href={`/projects/${project.slug}`}
              brandName={project.brandName}
              brandLogo={project.brandLogo}
              title={project.title}
              description={project.description}
              coverImage={project.coverImage}
              coverImageAlt={project.coverImageAlt}
              coverVideo={project.coverVideo}
              ctaLabel="View project"
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
