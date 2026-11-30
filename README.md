# Abdur Rahman — Portfolio

Personal site of Abdur Rahman: software engineering, LLM systems and trustworthy medical-imaging AI research.
Live at **https://abdurrahman599.github.io/** (GitHub Pages, static export).

Built with Next.js 15 (App Router, static export), React 19, TypeScript (strict), Tailwind CSS 4, Geist, lucide-react, Motion and next-themes.

## Run locally

Requires Node 20.9+ (CI uses Node 22).

```bash
npm ci
npm run dev        # http://localhost:3000
```

## Build and check

```bash
npm run lint
npm run typecheck
npm test               # vitest: content integrity, honesty rules, utilities
npm run build          # static export to out/
npm run check:export   # internal links, no phone numbers, required files, sitemap
npm run preview        # serve out/ like GitHub Pages at http://localhost:4173
npm run verify         # lint + typecheck + test + build + check:export
```

No environment variables or secrets are needed.

## Deploy (GitHub Pages)

1. Repository **Settings → Pages → Build and deployment → Source: GitHub Actions** (one-time).
2. Push or merge to `main`. `.github/workflows/deploy.yml` runs the quality gates, builds `out/` and deploys it with `actions/upload-pages-artifact` + `actions/deploy-pages`.
3. The workflow can also be started manually (Actions → "Deploy portfolio to GitHub Pages" → Run workflow).

The site is a root user site, so there is no `basePath`. `next.config.ts` sets `output: "export"`, `trailingSlash: true` and `images.unoptimized`. `public/.nojekyll` is included.

**Alternative hosting:** `out/` is plain static files; any static host (Nginx, Netlify, Cloudflare Pages) can serve it. For Nginx use `try_files $uri $uri/ $uri/index.html =404;` and `error_page 404 /404.html;`.

## Updating content

All copy lives in typed data files; components never need editing for content changes.

| What | File |
|---|---|
| Name, intro, headline, availability, education, certifications, PDFs | `src/data/profile.ts` |
| Roles and dates | `src/data/experience.ts` |
| Skills (grouped, no ratings) | `src/data/skills.ts` |
| Email / LinkedIn / GitHub / ORCID | `src/data/social-links.ts` |
| Navigation | `src/data/navigation.ts` |
| Projects and case studies (incl. architecture diagrams) | `src/content/projects.ts` |
| Publications and research pages | `src/content/research.ts` |
| Types for all of the above | `src/types/content.ts` |

**Rules** (several are enforced by `tests/content.test.ts`):
- Only add facts that are in the CV facts file. No phone number anywhere.
- Publication status must be real. Submitted manuscripts stay `status: "Submitted"`, `peerReviewed: false`. When a paper is accepted/published, update `status`, `statusLabel`, `peerReviewed`, `doi`, `series`, `citation` (ScholarlyArticle JSON-LD is then emitted automatically) and update the test that expects only C1 to be published.
- Do not link private repositories. Production apps are labelled as logins, not demos.
- Work in open pull requests is "built", not "shipped".

**Add a project:** append an object to `projects` in `src/content/projects.ts` with a unique kebab-case `slug`, an `order`, a `featured` flag, `cover` (3–4 short labels drawn as the card thumbnail) and an `architecture` diagram (stages → nodes). The page `/projects/<slug>/`, the card, the sitemap entry and the metadata are generated.

**Add a publication:** append to `publications` in `src/content/research.ts` with a new `id` (e.g. `J3`) and `slug`.

**Replace the CV PDFs:** copy the redacted *web* versions to `public/documents/Abdur_Rahman_Resume.pdf` and `public/documents/Abdur_Rahman_Academic_CV.pdf` (never the versions with phone number or referees).

**OG image:** edit `scripts/og/og-template.html`, then re-render `public/og.png` (1200×630) with headless Edge/Chrome; the command is in the template's header comment.

**Insights / blog:** intentionally not built yet because no posts exist. When the first real post is ready, add `@next/mdx` (or a TS content model like projects), `src/app/insights/page.tsx` and `src/app/insights/[slug]/page.tsx`, add "Insights" to `src/data/navigation.ts`, and remove the `insights/` guard from `scripts/check-export.mjs`.

## Project docs

- `docs/context/portfolio/decisions.md` — why: choices, honesty rules, rejected alternatives, open questions.
- `docs/context/portfolio/flow.md` — how: content → pages → static export → Pages workflow.
