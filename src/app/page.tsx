import type { Metadata } from "next";
import { ContactCTA } from "@/components/contact/contact-cta";
import { CareerPreview } from "@/components/home/career-preview";
import { EvidenceStrip } from "@/components/home/evidence-strip";
import { Expertise } from "@/components/home/expertise";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { Hero } from "@/components/home/hero";
import { ResearchPreview } from "@/components/home/research-preview";
import { Toolkit } from "@/components/home/toolkit";
import { JsonLd } from "@/components/ui/json-ld";
import { buildMetadata } from "@/lib/metadata";
import { SITE_DESCRIPTION } from "@/lib/site";
import { personJsonLd, websiteJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Abdur Rahman — Software Engineer & Trustworthy AI Researcher",
    description: SITE_DESCRIPTION,
    path: "/",
    type: "profile",
  }),
  title: { absolute: "Abdur Rahman — Software Engineer & Trustworthy AI Researcher" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <JsonLd data={websiteJsonLd()} />
      <Hero />
      <EvidenceStrip />
      <Expertise />
      <FeaturedProjects />
      <CareerPreview />
      <ResearchPreview />
      <Toolkit />
      <ContactCTA index="06" />
    </>
  );
}
