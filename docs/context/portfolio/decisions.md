# Portfolio — Decisions

Date: 2026-12-01 · Branch: `nextjs-portfolio`

## Goal
Replace the old hand-written static page with a premium, credible portfolio for Abdur Rahman that serves three audiences: graduate admissions / supervisors (funded MS/PhD in trustworthy medical AI), research collaborators, and engineering employers. Spec: `Abdur_Rahman_Portfolio_Master_Prompt.md` (kept untracked), with the overrides below.

## Source of truth and honesty rules
- **All content comes from the CV facts file** (`D:\tutorials\CV\output\facts.md`) and the CV honesty rules (`docs/context/cv-resume/decisions.md` in the CV workspace). Polished wording is reused from the academic CV.
- **No phone number anywhere.** Enforced by unit tests (content) and by `scripts/check-export.mjs` (every exported file).
- **Publication status is explicit.** Only C1 (Springer LNNS vol. 1798) is "Published" and `peerReviewed: true`. J1 (JMI, SPIE) and J2 (Academic Radiology) are "Submitted — …, Nov 2026" and labelled "not a peer-reviewed publication". Tests fail if J1/J2 text contains "published", "accepted" or "in press".
- **ScholarlyArticle JSON-LD only for C1** (`scholarlyArticleJsonLd` returns `null` unless published + peer reviewed + DOI).
- **RAVE (J2): no workload-reduction claim.** Its limitations state the three-way policy performed similarly to a binary answer/defer gate, and there is no external validation. Test-enforced.
- **J1 limitations** (retrospective, report-derived labels, modeled costs, CheXpert Plus needed local recalibration) are shown on the page.
- **CRM open PRs are "built", never "shipped/deployed".** A visible status note lists the November 2026 items that are open PRs. FAQ retrieval is described as keyword overlap (no RAG/embeddings claim).
- **CRM production volumes are labelled as company-supplied** (as of Nov 2026); code figures come from the repository.
- **Advex Direct** is described as a separate B2B product (not a white-label) and only his contributions are claimed.
- **Private code gets no link** (KiddoNest, RAVE repo, CRM, Advex). Production apps are linked as "production app login, not a public demo".
- Excluded projects: Affix, Simply-Receips, News-Article-Share-Prediction, DeviceMart, bigshop, House Rental (test-enforced).
- C1 limitations are not paraphrased (not in the facts file); the page says so instead of inventing them.
- Subgroup audit numbers for J1 (77/80, 78/80) are shown verbatim without interpreting what each check measured.

## Stack (pinned, known-stable versions)
| Package | Version | Why |
|---|---|---|
| next | 15.5.29 | App Router + static export; latest 15.x patch line |
| react / react-dom | 19.2.9 | Required by Next 15 |
| typescript | 5.9.3 (strict + `noUncheckedIndexedAccess`) | |
| tailwindcss + @tailwindcss/postcss | 4.1.18 | CSS-first tokens via `@theme inline`, no config file |
| geist | 1.4.2 | Geist Sans + Geist Mono through `next/font` |
| lucide-react | 0.544.0 | Icons (brand marks drawn inline: GitHub, LinkedIn, ORCID) |
| motion | 12.23.24 | Only for mobile menu presence and project-filter layout animation (`LazyMotion` + `m`) |
| next-themes | 0.4.6 | Dark-first theme with class strategy |
| eslint 9 + eslint-config-next 15.5.29 | flat config via `FlatCompat` |
| vitest | 3.2.4 | Content-validation and utility tests |

Rejected / not added:
- **shadcn/ui, Radix**: no component needed them (no dialogs, menus, forms). Native elements + Tailwind are smaller.
- **Zod**: content is typed TS objects validated at compile time; runtime rules (status, links, phone) live in tests instead of a runtime dependency.
- **MDX / KaTeX / Insights routes**: no posts exist, so Insights is omitted from routes, nav and home (the smoke test fails if `out/insights/` appears). The only formula (J1's guarantee) is rendered as styled text. Add MDX when the first real post exists (see README).
- **Contact form / server**: impossible on GitHub Pages and unnecessary; a `mailto:` CTA plus verified profiles. No fake success states.
- **Vercel**: hosting is GitHub Pages (user choice). Static export, `trailingSlash: true`, `images.unoptimized`, no basePath (root user site).
- **framer-motion for scroll reveals**: scroll reveals use CSS scroll-driven animations (`animation-timeline: view()`) inside `prefers-reduced-motion: no-preference`; unsupported browsers just show content. Hero entrance is CSS keyframes. Zero JS needed for content to appear.

## Design
- Tokens exactly as the master prompt (dark `#0B1120/#111827/#172033`, accent `#3B82F6` / light `#2563EB`). Button fill is `#2563EB` in both themes because white on `#3B82F6` is only ~3.7:1.
- Distinctive elements instead of template blocks: hairline engineering grid, numbered section indices, mono labels, `[J1]/[J2]/[C1]` IDs shared with the CV, a "risk gate" motif in the hero (cases → gate → release/refer), and **architecture diagrams drawn in HTML/SVG** as project "thumbnails" and case-study figures (no screenshots exist for private systems).
- Evidence strip uses static figures with context, not animated counters. Skills are grouped lists, no bars.
- Dark is the default (`defaultTheme="dark"`, `enableSystem=false`, `dark` class in SSR HTML so no-JS visitors get the designed theme). Toggle persists in localStorage.

## SEO
- Metadata API per page (`buildMetadata`): title, description, canonical on `https://abdurrahman599.github.io/...` with trailing slash, OG + Twitter with a static `public/og.png` (source: `scripts/og/og-template.html`, rendered with headless Edge).
- JSON-LD: Person + WebSite (home), ProfilePage (about), BreadcrumbList (inner pages), ScholarlyArticle (C1 only).
- `sitemap.ts` / `robots.ts` with `dynamic = "force-static"`. Custom `not-found.tsx` → `404.html` (served by Pages).

## Open questions
- LeetCode/Codeforces handles unknown, so "500+ problems solved" has no link.
- Should the site show a Google Scholar profile? None provided.
- When J1/J2 decisions arrive, update `status`, `statusLabel`, `peerReviewed`, DOI and citation in `src/content/research.ts`; tests will then need the "only C1 published" assertion updated.
- Optional later: per-page OG images, analytics (none added — no consent banner needed now).
