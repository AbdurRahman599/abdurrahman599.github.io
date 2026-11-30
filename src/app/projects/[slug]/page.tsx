import { ExternalLink, Info, Lock } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactCTA } from "@/components/contact/contact-cta";
import { BulletList, DetailSection, MetricGrid, OnThisPage } from "@/components/layout/detail-section";
import { PageHeader } from "@/components/layout/page-header";
import { ArchitectureDiagram } from "@/components/projects/architecture-diagram";
import { ProjectCard } from "@/components/projects/project-card";
import { ResearchCard } from "@/components/research/research-card";
import { TechBadge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { getProject, getProjects, getPublicationsByIds, getRelatedProjects } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return buildMetadata({
    title: `${project.title} — case study`,
    description: project.tagline,
    path: `/projects/${project.slug}/`,
    type: "article",
  });
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project);
  const research = getPublicationsByIds(project.relatedResearch);

  const sections = [
    { id: "overview", title: "Overview", show: true },
    { id: "problem", title: "The problem", show: project.problem.length > 0 },
    { id: "contributions", title: "What I built", show: project.contributions.length > 0 },
    { id: "architecture", title: "Architecture", show: true },
    { id: "challenges", title: "Challenges and solutions", show: project.challenges.length > 0 },
    { id: "results", title: "Results and evidence", show: project.results.length > 0 },
    { id: "principles", title: "Design principles", show: project.principles.length > 0 },
    { id: "stack", title: "Stack", show: project.stack.length > 0 },
  ].filter((s) => s.show);
  const indexOf = (id: string) => String(sections.findIndex((s) => s.id === id) + 1).padStart(2, "0");

  return (
    <>
      <PageHeader
        eyebrow={`${project.category} · ${project.period}`}
        title={project.title}
        description={project.tagline}
        crumbs={[
          { name: "Projects", path: "/projects/" },
          { name: project.title, path: `/projects/${project.slug}/` },
        ]}
      >
        <div className="flex flex-col gap-5">
          <dl className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Role</dt>
              <dd className="mt-1 text-fg">{project.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Period</dt>
              <dd className="mt-1 text-fg">{project.period}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Code</dt>
              <dd className="mt-1 text-fg">{project.links.some((l) => l.kind === "github") ? "Public on GitHub" : "Private"}</dd>
            </div>
          </dl>
          <div className="flex flex-wrap items-center gap-3">
            {project.links.map((link) => (
              <span key={link.href} className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
                <ButtonLink href={link.href} variant={link.kind === "github" ? "primary" : "secondary"}>
                  {link.kind === "github" ? <GitHubIcon className="size-4" /> : <ExternalLink aria-hidden="true" className="size-4" />}
                  {link.label}
                  {link.note ? <span className="sr-only"> ({link.note})</span> : null}
                </ButtonLink>
                {link.note ? (
                  <span aria-hidden="true" className="font-mono text-xs text-muted">
                    {link.note}
                  </span>
                ) : null}
              </span>
            ))}
            {project.codeNote ? (
              <p className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                <Lock aria-hidden="true" className="size-3.5" />
                {project.codeNote}
              </p>
            ) : null}
          </div>
        </div>
      </PageHeader>

      {project.metrics.length > 0 ? (
        <section aria-label="Key figures" className="border-b border-line bg-bg-2/40 py-10">
          <Container>
            <MetricGrid metrics={project.metrics} note={project.metricsNote} />
          </Container>
        </section>
      ) : null}

      <Container className="py-14 sm:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <OnThisPage items={sections} />
          </aside>
          <article className="min-w-0 lg:col-span-9">
            {project.statusNote ? (
              <p className="mb-10 flex gap-3 rounded-xl border border-warn/30 bg-warn-soft p-4 text-sm leading-relaxed text-fg">
                <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-warn" />
                <span>{project.statusNote}</span>
              </p>
            ) : null}

            <DetailSection id="overview" index={indexOf("overview")} title="Overview">
              <div className="prose-body max-w-3xl">
                {project.overview.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </DetailSection>

            {project.problem.length > 0 ? (
              <DetailSection id="problem" index={indexOf("problem")} title="The problem">
                <div className="max-w-3xl">
                  <BulletList items={project.problem} />
                </div>
              </DetailSection>
            ) : null}

            {project.contributions.length > 0 ? (
              <DetailSection id="contributions" index={indexOf("contributions")} title="What I built">
                <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {project.contributions.map((c) => (
                    <li key={c.title} className="rounded-xl border border-line bg-surface p-5">
                      <h3 className="font-semibold tracking-tight text-fg">{c.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed">{c.body}</p>
                    </li>
                  ))}
                </ul>
              </DetailSection>
            ) : null}

            <DetailSection id="architecture" index={indexOf("architecture")} title="Architecture">
              <ArchitectureDiagram diagram={project.architecture} label={`${project.title} architecture diagram`} />
            </DetailSection>

            {project.challenges.length > 0 ? (
              <DetailSection id="challenges" index={indexOf("challenges")} title="Challenges and solutions">
                <ol className="space-y-4">
                  {project.challenges.map((c, i) => (
                    <li key={c.challenge} className="grid gap-3 rounded-xl border border-line p-5 md:grid-cols-2 md:gap-6">
                      <div>
                        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Challenge {i + 1}</p>
                        <p className="mt-2 text-fg">{c.challenge}</p>
                      </div>
                      <div className="md:border-l md:border-line md:pl-6">
                        <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">Approach</p>
                        <p className="mt-2">{c.solution}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </DetailSection>
            ) : null}

            {project.results.length > 0 ? (
              <DetailSection id="results" index={indexOf("results")} title="Results and evidence">
                <div className="max-w-3xl">
                  <BulletList items={project.results} />
                </div>
              </DetailSection>
            ) : null}

            {project.principles.length > 0 ? (
              <DetailSection id="principles" index={indexOf("principles")} title="Design principles">
                <div className="max-w-3xl">
                  <BulletList items={project.principles} />
                </div>
              </DetailSection>
            ) : null}

            <DetailSection id="stack" index={indexOf("stack")} title="Stack">
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech}>
                    <TechBadge className="px-2.5 py-1 text-xs text-fg/85">{tech}</TechBadge>
                  </li>
                ))}
              </ul>
            </DetailSection>
          </article>
        </div>
      </Container>

      {research.length > 0 ? (
        <section aria-labelledby="related-research" className="border-t border-line py-14 sm:py-20">
          <Container>
            <h2 id="related-research" className="text-2xl font-semibold tracking-tight text-fg">
              Related research
            </h2>
            <ul className="mt-8 grid gap-4">
              {research.map((pub) => (
                <li key={pub.id}>
                  <ResearchCard pub={pub} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      {related.length > 0 ? (
        <section aria-labelledby="related-projects" className="border-t border-line bg-bg-2/40 py-14 sm:py-20">
          <Container>
            <h2 id="related-projects" className="text-2xl font-semibold tracking-tight text-fg">
              Related projects
            </h2>
            <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {related.map((p) => (
                <li key={p.slug}>
                  <ProjectCard project={p} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <ContactCTA />
    </>
  );
}
