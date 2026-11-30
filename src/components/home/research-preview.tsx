import { getPublications } from "@/lib/content";
import { ArrowLink } from "../ui/arrow-link";
import { Container } from "../ui/container";
import { SectionHeading } from "../ui/section-heading";
import { ResearchCard } from "../research/research-card";

export function ResearchPreview() {
  const pubs = getPublications();
  return (
    <section aria-labelledby="research-title" className="border-t border-line py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="research-title"
          index="04"
          eyebrow="Research"
          title="Risk-aware and explainable AI, with a focus on chest radiographs."
          description="One published paper and two journal submissions, each labelled with its actual status. Submitted manuscripts are not peer-reviewed publications yet."
          action={<ArrowLink href="/research/">Research overview</ArrowLink>}
        />
        <ul className="mt-14 grid gap-4">
          {pubs.map((pub) => (
            <li key={pub.id} className="reveal">
              <ResearchCard pub={pub} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
