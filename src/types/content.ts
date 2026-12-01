/**
 * Typed content models. All public copy lives in src/data and src/content;
 * components only render what these models describe.
 */

export type LinkKind = "github" | "live" | "doi" | "pdf" | "external";

export interface ContentLink {
  label: string;
  href: string;
  kind: LinkKind;
  /** Short clarifier shown next to the link, e.g. "staff login, not a demo". */
  note?: string;
}

export interface DiagramNode {
  label: string;
  detail?: string;
  /** Highlight the node (the part of the system this page is about). */
  emphasis?: boolean;
}

export interface DiagramStage {
  title: string;
  nodes: DiagramNode[];
}

export interface Diagram {
  /** Accessible caption describing the flow in one sentence. */
  caption: string;
  stages: DiagramStage[];
}

export interface Metric {
  value: string;
  label: string;
}

export interface TitledText {
  title: string;
  body: string;
}

export const PROJECT_CATEGORIES = ["Production", "Research", "Personal"] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface Project {
  slug: string;
  title: string;
  /** One line used on cards and in metadata. */
  tagline: string;
  category: ProjectCategory;
  period: string;
  role: string;
  /** Sort order on the projects page (lower first). */
  order: number;
  featured: boolean;
  stack: string[];
  /** Short chain of labels drawn as the card cover (a mini architecture sketch). */
  cover: string[];
  links: ContentLink[];
  /** Shown when there is intentionally no code link. */
  codeNote?: string;
  metrics: Metric[];
  /** Optional caveat about the evidence (e.g. who supplied the figures). */
  metricsNote?: string;
  overview: string[];
  problem: string[];
  contributions: TitledText[];
  architecture: Diagram;
  challenges: { challenge: string; solution: string }[];
  results: string[];
  principles: string[];
  /** Honest status notes (e.g. work that is built but still in review). */
  statusNote?: string;
  relatedResearch: string[];
  relatedProjects: string[];
}

export type PublicationStatus = "Published" | "Submitted" | "Ongoing";

export interface Author {
  name: string;
  self?: boolean;
  note?: string;
}

export interface Publication {
  /** Stable short ID used across the site and CV, e.g. "J1". */
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  status: PublicationStatus;
  /** Human-readable status line, e.g. "Submitted — Journal of Medical Imaging (SPIE), Nov 2026". */
  statusLabel: string;
  venue: string;
  year: number;
  authors: Author[];
  authorRole: string;
  affiliation?: string;
  peerReviewed: boolean;
  summary: string;
  question: string;
  motivation: string[];
  method: string[];
  methodDiagram?: Diagram;
  /** Optional formal statement rendered as math-styled text. */
  guarantee?: { expression: string; explanation: string };
  datasets: { name: string; note: string }[];
  setup: string[];
  results: Metric[];
  resultNotes: string[];
  limitations: string[];
  /** Shown when limitations are not listed on the site. */
  limitationsNote?: string;
  links: ContentLink[];
  doi?: string;
  pages?: string;
  /** Book series details for published proceedings (used in ScholarlyArticle data). */
  series?: { name: string; volume: string; publisher: string };
  citation: string;
  keywords: string[];
  relatedProject?: string;
}

export type ExperienceCategory = "Engineering" | "Research" | "Teaching";

export interface ExperienceRole {
  id: string;
  title: string;
  organization: string;
  organizationNote?: string;
  location: string;
  start: string;
  end: string;
  category: ExperienceCategory;
  summary: string;
  highlights: string[];
  links: ContentLink[];
  stack: string[];
  publicationIds: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: "github" | "linkedin" | "orcid" | "scholar" | "mail";
}

export interface NavItem {
  label: string;
  href: string;
}
