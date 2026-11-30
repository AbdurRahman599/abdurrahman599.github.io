import { getFeaturedProjects } from "@/lib/content";
import { ArrowLink } from "../ui/arrow-link";
import { Container } from "../ui/container";
import { SectionHeading } from "../ui/section-heading";
import { ProjectCard } from "../projects/project-card";

export function FeaturedProjects() {
  const projects = getFeaturedProjects(4);
  return (
    <section aria-labelledby="work-title" className="border-t border-line py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="work-title"
          index="02"
          eyebrow="Selected work"
          title="Systems in production, and the research code behind the papers."
          description="No screenshots of private systems: each case study explains the architecture, my part in it and the evidence."
          action={<ArrowLink href="/projects/">All projects</ArrowLink>}
        />
        <ul className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <li key={project.slug} className="reveal">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
