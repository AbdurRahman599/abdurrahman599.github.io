import type { MetadataRoute } from "next";
import { mainNav } from "@/data/navigation";
import { getProjects, getPublications } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["/", ...mainNav.map((n) => n.href)];
  return [
    ...staticPages.map((path) => ({
      url: absoluteUrl(path),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
    ...getProjects().map((p) => ({
      url: absoluteUrl(`/projects/${p.slug}/`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...getPublications().map((p) => ({
      url: absoluteUrl(`/research/${p.slug}/`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
