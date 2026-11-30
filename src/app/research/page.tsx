import type { Metadata } from "next";
import { ContactCTA } from "@/components/contact/contact-cta";
import { PageHeader } from "@/components/layout/page-header";
import { ResearchCard } from "@/components/research/research-card";
import { StatusBadge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { profile } from "@/data/profile";
import { getPublications } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Research",
  description:
    "Abdur Rahman's research on trustworthy, risk-aware AI for chest radiographs and explainable AI: one Springer LNNS paper and two journal submissions, each with its actual status.",
  path: "/research/",
});

export default function ResearchPage() {
  const pubs = getPublications();
  const published = pubs.filter((p) => p.status === "Published").length;
  const submitted = pubs.filter((p) => p.status === "Submitted").length;

  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="When should a medical-imaging model answer, and when should it refer?"
        description={
          <p>
            My research is on trustworthy, risk-aware machine learning for medical imaging: statistical guarantees on missed findings,
            conformal prediction, selective prediction and human–AI deferral, evaluated across datasets. It started with explainable
            AI in my undergraduate thesis.
          </p>
        }
        crumbs={[{ name: "Research", path: "/research/" }]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href={profile.documents.academicCv}>
            Academic CV <span className="sr-only">(PDF)</span>
          </ButtonLink>
          <ButtonLink href="https://orcid.org/0009-0005-5495-5405" variant="secondary">
            ORCID {profile.orcid}
          </ButtonLink>
        </div>
      </PageHeader>

      <Container className="py-14 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <aside className="space-y-10 lg:col-span-4">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Research interests</h2>
              <ul className="mt-4 space-y-3">
                {profile.researchInterests.map((interest) => (
                  <li key={interest} className="flex gap-3 text-[15px] leading-relaxed text-fg">
                    <span aria-hidden="true" className="mt-[11px] h-px w-3 shrink-0 bg-accent" />
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Status key</h2>
              <ul className="mt-4 space-y-3 text-sm text-muted">
                <li className="flex flex-wrap items-center gap-3">
                  <StatusBadge status="Published" /> peer reviewed and published ({published})
                </li>
                <li className="flex flex-wrap items-center gap-3">
                  <StatusBadge status="Submitted" /> manuscript submitted to a journal; not yet peer reviewed ({submitted})
                </li>
              </ul>
            </div>
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Data access</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                PhysioNet credentialed access for MIMIC data. Work so far uses MIMIC-CXR, MIMIC-IV, CheXpert Plus and NIH ChestX-ray14.
              </p>
            </div>
          </aside>
          <section aria-labelledby="pubs-title" className="lg:col-span-8">
            <h2 id="pubs-title" className="sr-only">
              Publications and manuscripts
            </h2>
            <ul className="grid gap-4">
              {pubs.map((pub) => (
                <li key={pub.id}>
                  <ResearchCard pub={pub} headingLevel="h3" />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Container>
      <ContactCTA />
    </>
  );
}
