import type { Metadata } from "next";
import { ContactCTA } from "@/components/contact/contact-cta";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectGrid } from "@/components/projects/project-grid";
import { Container } from "@/components/ui/container";
import { getProjects } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Projects",
  description:
    "Case studies by Abdur Rahman: a production student-recruitment CRM with an LLM document pipeline, Advex Direct, the Adaptive Risk Gate research code, KiddoNest and Ovenza.",
  path: "/projects/",
});

export default function ProjectsPage() {
  const projects = getProjects();
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Case studies, with the architecture instead of screenshots."
        description="Production systems I work on, research code behind my papers, and products I built alone. Each page separates what I built from what the wider team built, and says which code is private."
        crumbs={[{ name: "Projects", path: "/projects/" }]}
      />
      <section aria-label="Project list" className="py-14 sm:py-20">
        <Container>
          <ProjectGrid projects={projects} />
        </Container>
      </section>
      <ContactCTA />
    </>
  );
}
