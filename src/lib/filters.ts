import type { ExperienceCategory, ExperienceRole, Project, ProjectCategory } from "@/types/content";

export type ProjectFilter = "All" | ProjectCategory;
export type ExperienceFilter = "All" | ExperienceCategory;

/** Filter projects by category and a free-text query over title, tagline, role and stack. */
export function filterProjects(projects: Project[], category: ProjectFilter, query: string): Project[] {
  const q = query.trim().toLowerCase();
  return projects.filter((p) => {
    if (category !== "All" && p.category !== category) return false;
    if (!q) return true;
    const haystack = [p.title, p.tagline, p.role, ...p.stack].join(" ").toLowerCase();
    return haystack.includes(q);
  });
}

export function filterExperience(roles: ExperienceRole[], category: ExperienceFilter): ExperienceRole[] {
  return category === "All" ? roles : roles.filter((r) => r.category === category);
}
