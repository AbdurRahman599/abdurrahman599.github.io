import { describe, expect, it } from "vitest";
import { projects } from "@/content/projects";
import { publications } from "@/content/research";
import { experience } from "@/data/experience";
import { mainNav } from "@/data/navigation";
import { profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import { socialLinks } from "@/data/social-links";
import { getFeaturedProjects, getProject, getPublicationsByIds, getRelatedProjects } from "@/lib/content";
import { scholarlyArticleJsonLd } from "@/lib/structured-data";

const allContent = JSON.stringify({ projects, publications, experience, profile, skillGroups, socialLinks, mainNav });

describe("content integrity", () => {
  it("has unique, URL-safe slugs and IDs", () => {
    const slugs = [...projects.map((p) => p.slug), ...publications.map((p) => p.slug)];
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    const ids = publications.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("resolves every cross-reference", () => {
    const projectSlugs = new Set(projects.map((p) => p.slug));
    const pubIds = new Set(publications.map((p) => p.id));
    for (const p of projects) {
      for (const r of p.relatedProjects) expect(projectSlugs.has(r), `${p.slug} → ${r}`).toBe(true);
      for (const r of p.relatedResearch) expect(pubIds.has(r), `${p.slug} → ${r}`).toBe(true);
    }
    for (const pub of publications) if (pub.relatedProject) expect(projectSlugs.has(pub.relatedProject)).toBe(true);
    for (const role of experience) for (const id of role.publicationIds) expect(pubIds.has(id)).toBe(true);
  });

  it("never contains a phone number", () => {
    expect(allContent).not.toMatch(/\+\s?880/);
    expect(allContent).not.toMatch(/01866|845599/);
  });

  it("does not list excluded projects", () => {
    for (const name of ["Affix", "Simply-Receips", "News-Article", "DeviceMart", "bigshop", "House Rental"]) {
      expect(allContent.toLowerCase()).not.toContain(name.toLowerCase());
    }
  });

  it("does not link private repositories", () => {
    const kiddonest = getProject("kiddonest");
    expect(kiddonest?.links.some((l) => l.kind === "github")).toBe(false);
    expect(allContent).not.toMatch(/github\.com\/AbdurRahman599\/(KiddoNest|cxr-answer-ask-defer)/i);
  });

  it("uses https for external links", () => {
    const links = [...projects.flatMap((p) => p.links), ...publications.flatMap((p) => p.links), ...experience.flatMap((e) => e.links)];
    for (const l of links) expect(l.href).toMatch(/^https:\/\//);
  });
});

describe("honesty rules", () => {
  it("marks only C1 as published and peer reviewed", () => {
    const published = publications.filter((p) => p.status === "Published");
    expect(published.map((p) => p.id)).toEqual(["C1"]);
    for (const p of publications) expect(p.peerReviewed).toBe(p.status === "Published");
  });

  it("labels J1 and J2 as submitted with venue and date", () => {
    const j1 = publications.find((p) => p.id === "J1");
    const j2 = publications.find((p) => p.id === "J2");
    expect(j1?.statusLabel).toBe("Submitted — Journal of Medical Imaging (SPIE), Nov 2026");
    expect(j2?.statusLabel).toBe("Submitted — Academic Radiology (Elsevier), Nov 2026");
    for (const p of [j1, j2]) {
      expect(p?.status).toBe("Submitted");
      expect(JSON.stringify(p)).not.toMatch(/\b(published|peer[- ]reviewed publication|accepted|in press)\b/i);
    }
  });

  it("has no code link for J2 and the public repo for J1", () => {
    expect(publications.find((p) => p.id === "J2")?.links).toEqual([]);
    expect(publications.find((p) => p.id === "J1")?.links[0]?.href).toBe("https://github.com/AbdurRahman599/adaptive-risk-gate");
  });

  it("never claims workload reduction for RAVE and states its limitations", () => {
    const j2 = publications.find((p) => p.id === "J2");
    // Everything except the limitations, which explicitly disclaim the claim.
    const text = JSON.stringify({ ...j2, limitations: [] });
    expect(text).not.toMatch(/reduc(e|es|ed|ing|tion).{0,20}workload|workload.{0,20}reduc/i);
    expect(j2?.limitations.join(" ")).toMatch(/No external validation/);
    expect(j2?.limitations.join(" ")).toMatch(/binary answer\/defer gate/);
  });

  it("states J1 limitations honestly", () => {
    const lim = publications.find((p) => p.id === "J1")?.limitations.join(" ") ?? "";
    expect(lim).toMatch(/Retrospective/);
    expect(lim).toMatch(/radiology reports/);
    expect(lim).toMatch(/modeled/);
  });

  it("does not describe open-PR CRM work as shipped or deployed", () => {
    const crm = getProject("channel-partner-panel-crm");
    // The status note itself says these items are not shipped; check everything else.
    expect(JSON.stringify({ ...crm, statusNote: "" })).not.toMatch(/\b(shipped|deployed)\b/i);
    expect(JSON.stringify(crm)).not.toMatch(/\b(RAG|embeddings-based|vector search)\b/);
  });

  it("emits ScholarlyArticle data only for the published paper", () => {
    const withData = publications.filter((p) => scholarlyArticleJsonLd(p) !== null).map((p) => p.id);
    expect(withData).toEqual(["C1"]);
  });
});

describe("content helpers", () => {
  it("returns up to four featured projects in order", () => {
    const featured = getFeaturedProjects(4);
    expect(featured.length).toBeLessThanOrEqual(4);
    expect(featured[0]?.slug).toBe("channel-partner-panel-crm");
    const orders = featured.map((p) => p.order);
    expect([...orders].sort((a, b) => a - b)).toEqual(orders);
  });

  it("finds related projects without self-reference", () => {
    for (const p of projects) expect(getRelatedProjects(p).some((r) => r.slug === p.slug)).toBe(false);
  });

  it("preserves the order of requested publication IDs", () => {
    expect(getPublicationsByIds(["C1", "J1", "missing"]).map((p) => p.id)).toEqual(["C1", "J1"]);
  });
});
