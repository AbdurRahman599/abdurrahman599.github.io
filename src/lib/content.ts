import { projects } from "@/content/projects";
import { publications } from "@/content/research";
import type { Project, Publication } from "@/types/content";
import { pickByKeys } from "./utils";

export function getProjects(): Project[] {
  return [...projects].sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(limit = 4): Project[] {
  return getProjects()
    .filter((p) => p.featured)
    .slice(0, limit);
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getRelatedProjects(project: Project): Project[] {
  return pickByKeys(projects, project.relatedProjects, (p) => p.slug).filter((p) => p.slug !== project.slug);
}

/** Publications ordered: submitted journal manuscripts first (J1, J2), then published conference paper. */
export function getPublications(): Publication[] {
  return [...publications];
}

export function getPublication(slug: string): Publication | undefined {
  return publications.find((p) => p.slug === slug);
}

export function getPublicationById(id: string): Publication | undefined {
  return publications.find((p) => p.id === id);
}

export function getPublicationsByIds(ids: readonly string[]): Publication[] {
  return pickByKeys(publications, ids, (p) => p.id);
}

export function getProjectTechnologies(): string[] {
  return Array.from(new Set(projects.flatMap((p) => p.stack))).sort((a, b) => a.localeCompare(b));
}
