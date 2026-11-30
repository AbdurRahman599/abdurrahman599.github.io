import { BookOpen, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCTA } from "@/components/contact/contact-cta";
import { BulletList, DetailSection, OnThisPage } from "@/components/layout/detail-section";
import { PageHeader } from "@/components/layout/page-header";
import { ArchitectureDiagram } from "@/components/projects/architecture-diagram";
import { AuthorList } from "@/components/research/research-card";
import { StatusBadge, TechBadge } from "@/components/ui/badge";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { getProject, getPublication, getPublications } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { scholarlyArticleJsonLd } from "@/lib/structured-data";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getPublications().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const pub = getPublication(slug);
  if (!pub) return {};
  return buildMetadata({
    title: `[${pub.id}] ${pub.shortTitle}`,
    description: `${pub.statusLabel}. ${pub.summary}`.slice(0, 300),
    path: `/research/${pub.slug}/`,
    type: "article",
  });
}

export default async function ResearchDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const pub = getPublication(slug);
  if (!pub) notFound();

  const project = pub.relatedProject ? getProject(pub.relatedProject) : undefined;

  const sections = [
    { id: "summary", title: "Summary" },
    { id: "question", title: "Research question" },
    { id: "motivation", title: "Motivation" },
    { id: "method", title: "Method" },
    { id: "datasets", title: "Data and setup" },
    { id: "results", title: "Key results" },
    { id: "limitations", title: "Limitations" },
    { id: "cite", title: "Citation" },
  ];
  const idx = (id: string) => String(sections.findIndex((s) => s.id === id) + 1).padStart(2, "0");

  return (
    <>
      <JsonLd data={scholarlyArticleJsonLd(pub)} />
      <PageHeader
        eyebrow={`[${pub.id}] · ${pub.year}`}
        title={pub.title}
        description={
          <p>
            <AuthorList pub={pub} />
            <span> · {pub.venue}</span>
          </p>
        }
        crumbs={[
          { name: "Research", path: "/research/" },
          { name: `[${pub.id}]`, path: `/research/${pub.slug}/` },
        ]}
      >
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={pub.status} label={pub.statusLabel} className="text-xs" />
            {!pub.peerReviewed ? (
              <span className="font-mono text-xs text-muted">Submitted manuscript, not a peer-reviewed publication.</span>
            ) : null}
          </div>
          <p className="text-sm text-muted">
            <span className="text-fg">My role:</span> {pub.authorRole}
            {pub.affiliation ? <span> · {pub.affiliation}</span> : null}
          </p>
          {pub.links.length > 0 ? (
            <div className="flex flex-wrap gap-3">
              {pub.links.map((link) => (
                <ButtonLink key={link.href} href={link.href} variant={link.kind === "doi" ? "primary" : "secondary"}>
                  {link.kind === "github" ? <GitHubIcon className="size-4" /> : <ExternalLink aria-hidden="true" className="size-4" />}
                  {link.label}
                </ButtonLink>
              ))}
            </div>
          ) : (
            <p className="font-mono text-xs text-muted">Code is not public for this manuscript.</p>
          )}
        </div>
      </PageHeader>

      <Container className="py-14 sm:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <OnThisPage items={sections} />
          </aside>
          <article className="min-w-0 lg:col-span-9">
            <DetailSection id="summary" index={idx("summary")} title="Summary">
              <p className="max-w-3xl text-lg leading-relaxed text-fg/90">{pub.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Keywords">
                {pub.keywords.map((k) => (
                  <li key={k}>
                    <TechBadge>{k}</TechBadge>
                  </li>
                ))}
              </ul>
            </DetailSection>

            <DetailSection id="question" index={idx("question")} title="Research question">
              <blockquote className="max-w-3xl border-l-2 border-accent pl-5 text-xl font-medium leading-snug tracking-tight text-fg">
                {pub.question}
              </blockquote>
            </DetailSection>

            <DetailSection id="motivation" index={idx("motivation")} title="Motivation">
              <div className="prose-body max-w-3xl">
                {pub.motivation.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </DetailSection>

            <DetailSection id="method" index={idx("method")} title="Method">
              <ol className="max-w-3xl space-y-3">
                {pub.method.map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span className="mt-0.5 font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              {pub.guarantee ? (
                <div className="mt-8 max-w-3xl rounded-xl border border-line bg-surface p-5">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Guarantee</p>
                  <p className="mt-3 overflow-x-auto font-[Cambria_Math,STIX_Two_Math,Latin_Modern_Math,Times_New_Roman,serif] text-xl italic text-fg">
                    {pub.guarantee.expression}
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed">{pub.guarantee.explanation}</p>
                </div>
              ) : null}
              {pub.methodDiagram ? (
                <ArchitectureDiagram diagram={pub.methodDiagram} label={`[${pub.id}] method diagram`} className="mt-8" />
              ) : null}
            </DetailSection>

            <DetailSection id="datasets" index={idx("datasets")} title="Data and setup">
              <div className="overflow-hidden rounded-xl border border-line">
                <table className="w-full text-left text-[15px]">
                  <caption className="sr-only">Datasets</caption>
                  <thead className="bg-bg-2 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Dataset
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Use
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {pub.datasets.map((d) => (
                      <tr key={d.name}>
                        <th scope="row" className="px-4 py-3 font-medium text-fg">
                          {d.name}
                        </th>
                        <td className="px-4 py-3">{d.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {pub.setup.length > 0 ? (
                <div className="mt-6 max-w-3xl">
                  <BulletList items={pub.setup} />
                </div>
              ) : null}
            </DetailSection>

            <DetailSection id="results" index={idx("results")} title="Key results">
              <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                {pub.results.map((r) => (
                  <div key={r.value + r.label} className="flex flex-col gap-2 bg-surface p-5">
                    <dt className="order-2 text-sm leading-snug text-muted">{r.label}</dt>
                    <dd className="order-1 font-mono text-2xl font-medium tracking-tight text-fg">{r.value}</dd>
                  </div>
                ))}
              </dl>
              {pub.resultNotes.length > 0 ? (
                <div className="mt-6 max-w-3xl">
                  <BulletList items={pub.resultNotes} />
                </div>
              ) : null}
            </DetailSection>

            <DetailSection id="limitations" index={idx("limitations")} title="Limitations">
              {pub.limitations.length > 0 ? (
                <div className="max-w-3xl rounded-xl border border-warn/30 bg-warn-soft p-5 text-fg">
                  <BulletList items={pub.limitations} />
                </div>
              ) : (
                <p className="max-w-3xl">{pub.limitationsNote}</p>
              )}
            </DetailSection>

            <DetailSection id="cite" index={idx("cite")} title="Citation">
              <p className="max-w-3xl rounded-xl border border-line bg-surface p-5 font-mono text-[13px] leading-relaxed text-fg/90">
                {pub.citation}
              </p>
              {project ? (
                <p className="mt-6 flex items-center gap-2 text-[15px]">
                  <BookOpen aria-hidden="true" className="size-4 text-accent" />
                  Engineering write-up of the code:{" "}
                  <Link href={`/projects/${project.slug}/`} className="font-medium text-accent underline-offset-4 hover:underline">
                    {project.title} case study
                  </Link>
                </p>
              ) : null}
            </DetailSection>
          </article>
        </div>
      </Container>
      <ContactCTA />
    </>
  );
}
