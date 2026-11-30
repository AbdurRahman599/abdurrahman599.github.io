# Portfolio — Flow

How content becomes pages, and how pages reach https://abdurrahman599.github.io/.

## Pipeline

```mermaid
flowchart LR
  F["facts.md (CV workspace)<br/>source of truth"] -.manual edit.-> D
  subgraph repo["Repository"]
    D["src/data/*.ts<br/>profile, experience, skills,<br/>social links, navigation"]
    C["src/content/*.ts<br/>projects, research"]
    T["src/types/content.ts<br/>typed models"]
    L["src/lib/*<br/>content getters, metadata,<br/>structured data, filters"]
    P["src/app/**/page.tsx<br/>Server Components"]
    K["Client islands<br/>header/menu, theme toggle,<br/>project + experience filters"]
    D --> L
    C --> L
    T -.types.-> D & C
    L --> P
    P --> K
  end
  P -->|next build<br/>output: export| O["out/<br/>static HTML, JS, CSS,<br/>404.html, sitemap.xml, robots.txt"]
  O --> X["scripts/check-export.mjs<br/>links · phone numbers · required files"]
  X --> A["GitHub Actions<br/>upload-pages-artifact"]
  A --> G["GitHub Pages<br/>abdurrahman599.github.io"]
```

## Build-time steps
1. `src/data` and `src/content` export plain typed objects. No component hard-codes biography or project facts.
2. `src/lib/content.ts` sorts and selects (featured projects, related items, publications by ID).
3. Route files render Server Components. Dynamic routes (`/projects/[slug]/`, `/research/[slug]/`) use `generateStaticParams` with `dynamicParams = false`, so every slug becomes a static HTML file.
4. `generateMetadata` / `buildMetadata` add title, description, canonical, Open Graph and Twitter tags; `JsonLd` writes structured data.
5. `sitemap.ts` and `robots.ts` are force-static and enumerate the same content getters, so a new project automatically appears in the sitemap.
6. `next build` with `output: "export"` writes `out/` (`trailingSlash: true` → `about/index.html`). `public/` is copied as-is (`.nojekyll`, `og.png`, photo, PDFs).

## Runtime (in the browser)
- HTML is complete without JavaScript: all text, links and diagrams are server-rendered.
- `next-themes` sets the `dark`/`light` class before paint from localStorage (default dark).
- Client islands hydrate: sticky header with active state + mobile menu (Escape closes, focus moves), theme toggle, project filter (category + search, `aria-live` count), experience filter.
- Motion: CSS entrance keyframes in the hero, CSS scroll-driven reveals; Motion (`LazyMotion`) only for menu and filter layout. All gated by `prefers-reduced-motion`.

## Quality gates
```
npm run lint        # ESLint (next/core-web-vitals + typescript)
npm run typecheck   # tsc --noEmit (strict)
npm test            # vitest: content integrity + honesty rules + utilities
npm run build       # static export to out/
npm run check:export# walks out/: internal links resolve, no phone numbers, required files, sitemap URLs resolve, no insights/
```
`npm run verify` runs all five. The Pages workflow runs the same gates before uploading `out/`.

## Deploy
`.github/workflows/deploy.yml`: on push to `main` (or manual dispatch) → checkout → Node 22 → `npm ci` → lint/typecheck/test → build → check:export → `actions/upload-pages-artifact` (path `out`) → `actions/deploy-pages`. Requires repository Settings → Pages → Source = "GitHub Actions".
