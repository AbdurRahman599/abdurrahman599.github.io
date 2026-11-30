import { describe, expect, it } from "vitest";
import { projects } from "@/content/projects";
import { experience } from "@/data/experience";
import { filterExperience, filterProjects } from "@/lib/filters";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl, withTrailingSlash } from "@/lib/site";
import { cn, formatPeriod, isExternalHref, pickByKeys } from "@/lib/utils";

describe("site URLs", () => {
  it("adds trailing slashes to routes but not to files", () => {
    expect(withTrailingSlash("/")).toBe("/");
    expect(withTrailingSlash("/about")).toBe("/about/");
    expect(withTrailingSlash("/about/")).toBe("/about/");
    expect(withTrailingSlash("/documents/cv.pdf")).toBe("/documents/cv.pdf");
    expect(withTrailingSlash("/projects#x")).toBe("/projects/#x");
  });

  it("builds canonical absolute URLs on the GitHub Pages origin", () => {
    expect(absoluteUrl("/")).toBe("https://abdurrahman599.github.io/");
    expect(absoluteUrl("research/x")).toBe("https://abdurrahman599.github.io/research/x/");
  });

  it("sets canonical and Open Graph data per page", () => {
    const meta = buildMetadata({ title: "About", description: "d", path: "/about/" });
    expect(meta.alternates?.canonical).toBe("https://abdurrahman599.github.io/about/");
    expect(JSON.stringify(meta.openGraph)).toContain("/og.png");
  });
});

describe("utils", () => {
  it("joins class names", () => {
    expect(cn("a", false, null, undefined, "b")).toBe("a b");
  });

  it("detects external links", () => {
    expect(isExternalHref("https://github.com")).toBe(true);
    expect(isExternalHref("mailto:x@y.z")).toBe(true);
    expect(isExternalHref("/about/")).toBe(false);
  });

  it("formats periods", () => {
    expect(formatPeriod("Dec 2024", "Present")).toBe("Dec 2024 – Present");
    expect(formatPeriod("2026", "2026")).toBe("2026");
  });

  it("picks by keys in key order", () => {
    expect(pickByKeys([{ k: "a" }, { k: "b" }], ["b", "z", "a"], (x) => x.k)).toEqual([{ k: "b" }, { k: "a" }]);
  });
});

describe("filters", () => {
  it("filters projects by category and query", () => {
    expect(filterProjects(projects, "All", "").length).toBe(projects.length);
    expect(filterProjects(projects, "Research", "").map((p) => p.slug)).toEqual(["adaptive-risk-gate"]);
    expect(filterProjects(projects, "All", "laravel 13").map((p) => p.slug)).toEqual(["kiddonest"]);
    expect(filterProjects(projects, "Personal", "pytorch")).toEqual([]);
  });

  it("filters experience by category", () => {
    expect(filterExperience(experience, "Teaching").map((r) => r.id)).toEqual(["iiuc-ta"]);
    expect(filterExperience(experience, "All").length).toBe(experience.length);
  });
});
