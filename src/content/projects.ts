import type { Project } from "@/types/content";

/**
 * Project case studies. Facts only (source: facts.md). There are no
 * screenshots: each project carries an architecture diagram instead.
 * Wording rule: open pull requests are "built", never "shipped" or "deployed".
 */
export const projects: Project[] = [
  {
    slug: "channel-partner-panel-crm",
    title: "Channel Partner Panel CRM",
    tagline:
      "Production student-recruitment CRM for 867+ staff across 17 branches, with an LLM document pipeline, real-time alerts and a security hardening pass.",
    category: "Production",
    period: "Dec 2024 – Present",
    role: "Software Engineer · second-largest contributor",
    order: 1,
    featured: true,
    stack: ["Laravel 11", "PHP 8.2", "Vue 3", "Vuetify", "Pinia", "MySQL", "Redis", "Reverb", "Sanctum", "OpenRouter", "Docker", "GitHub Actions"],
    cover: ["Vue 3 SPA", "Laravel API", "Queues · WebSockets", "LLM chain"],
    links: [
      { label: "app.shabujglobal.com", href: "https://app.shabujglobal.com", kind: "live", note: "production app login, not a public demo" },
    ],
    codeNote: "Private company codebase; no public repository.",
    metrics: [
      { value: "867+", label: "staff users across 17 branches" },
      { value: "44,600+", label: "leads managed" },
      { value: "~450", label: "API endpoints in the platform" },
      { value: "820+", label: "of my commits; 91 PRs opened (most on the team)" },
    ],
    metricsNote:
      "Production volumes (users, branches, leads, applications, students) were supplied by the company as of November 2026; code figures come from the repository.",
    overview: [
      "The Channel Partner Panel is the CRM that Shabuj Global Education (London, UK) uses to run student recruitment: 867+ staff across 17 branches manage 44,600+ leads, 5,180+ applications and 3,937 students in it.",
      "It is a Laravel 11 / PHP 8.2 API with a Vue 3, Vuetify and Pinia front end: roughly 450 API endpoints, 24 real-time broadcast events over Reverb WebSockets, 10 queued Redis jobs, 25 scheduled commands, Sanctum authentication, role-based access control and activity logging, Gmail integration over OAuth2, and Expo push notifications for the mobile app.",
      "I joined in December 2024 and have become the second-largest contributor on the team (820+ commits) with the most pull requests opened (91, of which 59 are merged and 13 open). I own several subsystems end to end.",
    ],
    problem: [
      "Every uploaded student document has to be identified and named correctly before counsellors can act on it, and passports have to be verified.",
      "Leads arrive through three ingestion paths; analysis later flagged 5,329 of 37,799 leads (14%) as duplicates.",
      "Counsellors work against deadlines (submission, offer chase, unconditional chase), so missed follow-ups need to surface, be acknowledged and escalate.",
      "An admin panel that holds personal data needs permission checks, input safety and abuse protection on every route, and pages that stay fast as data grows.",
    ],
    contributions: [
      {
        title: "LLM document pipeline",
        body: "Multimodal classification and auto-renaming of every uploaded student document. Requests go through OpenRouter with a cross-vendor fallback chain (Gemini 3.5 Flash-Lite → Claude Haiku 5.5 → GPT-5.4-mini) and escalate to a stronger model from a different vendor (Claude Sonnet 5.5) when confidence falls below 0.8 or the label is “Other”. I benchmarked 8 models on the exact production prompt before the switch: the new chain costs about 2–4× less per document and cut image latency from 6.6 s to 2.4 s in benchmarks, and it replaced a primary model the provider had retired. Accuracy on a labelled sample of real documents is the next step. Prompts run at temperature 0 with a JSON object output ({label, confidence, reason}) over a ~32-label enum. Provider data collection is denied (zero-retention routing for personal data). It runs as an idempotent queued job and also drives passport verification.",
      },
      {
        title: "AI counsellor chat (built, in review)",
        body: "Grounded reply suggestions and FAQ auto-answers. Every number, link and email in a suggestion must exist in the source FAQ; unresolved [check:] markers block sending; a topic auto-disables after 3 wrong-answer flags in 30 days. Caps of 500 calls per day and 30 per hour per user, token logging, a six-step least-load chat ownership cascade and working-calendar SLA escalation. FAQ retrieval is keyword overlap, not embeddings.",
      },
      {
        title: "Security and performance audit",
        body: "Led an audit of the admin panel: missing permission checks, stored XSS, IDOR, SSRF (redirect validation on AI course-URL extraction), Cloudflare Turnstile, login throttling and one-time password-reset tokens. The first fixes are merged; the remaining hardening pull requests are built and in review. Performance work cut the Users page from 110–170 queries to a handful, with grouped ageing queries, caching and debounced inputs.",
      },
      {
        title: "Action alerts",
        body: "A mandatory-acknowledgement alert engine: a state machine with enforcement middleware, observer-based auto-completion, deadlines, escalation, snooze and bulk dispatch, plus SLA-breach escalation over email, WebSockets and Expo push.",
      },
      {
        title: "Lead ingestion and de-duplication",
        body: "A lead ingestion API with region auto-routing and duplicate detection across three ingestion paths, grouping related enquiries. It flagged 5,329 of 37,799 leads (14%) as duplicates.",
      },
      {
        title: "Platform and delivery",
        body: "Unified activity logging and analytics, SLA dashboards (submit, offer chase, unconditional chase), automated daily reports, force-logout over WebSockets with token revocation, secure document preview (LibreOffice → PDF), a compact data-table system, the first GitHub Actions deploy workflows (dev and prod) and 64 test files.",
      },
    ],
    architecture: {
      caption:
        "Staff use a Vue 3 single-page app backed by a Laravel 11 API. Work that should not block a request (LLM calls, reports, alerts) runs on Redis queues and scheduled commands, and results reach users over Reverb WebSockets, email and Expo push.",
      stages: [
        {
          title: "Clients",
          nodes: [
            { label: "Vue 3 staff SPA", detail: "Vuetify · Pinia" },
            { label: "Mobile app", detail: "Expo push" },
            { label: "Lead sources", detail: "3 ingestion paths" },
          ],
        },
        {
          title: "API",
          nodes: [
            { label: "Laravel 11 API", detail: "~450 endpoints", emphasis: true },
            { label: "Sanctum · RBAC", detail: "activity log" },
          ],
        },
        {
          title: "Async",
          nodes: [
            { label: "Redis queues", detail: "10 jobs" },
            { label: "Scheduler", detail: "25 commands" },
            { label: "Reverb WebSockets", detail: "24 events" },
          ],
        },
        {
          title: "Services",
          nodes: [
            { label: "OpenRouter LLM chain", detail: "Gemini 3.5 Flash-Lite → Claude Haiku 5.5 → GPT-5.4-mini", emphasis: true },
            { label: "Gmail API", detail: "OAuth2" },
            { label: "Document preview", detail: "LibreOffice → PDF" },
          ],
        },
        {
          title: "Data",
          nodes: [
            { label: "MySQL", detail: "system of record" },
            { label: "Redis", detail: "queues · cache" },
          ],
        },
      ],
    },
    challenges: [
      {
        challenge: "LLM output is probabilistic, and a wrong document label misleads a counsellor.",
        solution:
          "Constrain the output (temperature 0, JSON object, fixed label enum), make confidence explicit, and escalate low-confidence or “Other” results to a stronger model instead of trusting the first answer.",
      },
      {
        challenge: "Student documents contain personal data that should not be retained by model providers.",
        solution: "Route requests with provider data collection denied (zero retention) and keep processing inside an idempotent queued job.",
      },
      {
        challenge: "A chat assistant that invents a fee, a link or an email address does real damage.",
        solution:
          "Grounding guards: every number, link and email must appear in the source FAQ, [check:] markers block sending, and topics that collect wrong-answer flags switch themselves off.",
      },
      {
        challenge: "Fetching course pages from user-supplied URLs opens an SSRF path.",
        solution: "Validate every redirect hop before following it during AI course-URL extraction.",
      },
    ],
    results: [
      "The Users page went from 110–170 database queries per load to a handful.",
      "Lead de-duplication flagged 5,329 of 37,799 leads (14%) as duplicates across three ingestion paths.",
      "820+ commits and 91 pull requests opened (59 merged, 13 open): second-largest contributor and most PRs opened on the team.",
      "Wrote the team's first GitHub Actions deploy workflows and added 64 test files.",
    ],
    principles: [
      "Treat model output like user input: enumerate it, score it, and escalate when unsure.",
      "Put hard limits (rate, cost, grounding) around every LLM feature before widening its use.",
    ],
    statusNote:
      "Several November 2026 items (the AI counsellor chat, part of the security hardening and an HR module) are built and open as pull requests; they are not described here as shipped.",
    relatedResearch: [],
    relatedProjects: ["advex-direct", "kiddonest"],
  },
  {
    slug: "advex-direct",
    title: "Advex Direct",
    tagline:
      "B2B portal connecting vetted international education agencies with 142 UK universities. I built chase dashboards, MOU tracking, document transfer and registration approvals.",
    category: "Production",
    period: "Jul – Aug 2026",
    role: "Software Engineer · feature contributor",
    order: 3,
    featured: true,
    stack: ["Dashboards", "Approval workflows", "Document transfer", "Alerts"],
    cover: ["Agencies", "Advex Direct", "142 UK universities"],
    links: [{ label: "app.advexdirect.com", href: "https://app.advexdirect.com", kind: "live", note: "production app" }],
    codeNote: "Private company codebase; no public repository.",
    metrics: [
      { value: "142", label: "UK universities on the portal" },
      { value: "14", label: "commits from me, Jul – Aug 2026" },
    ],
    overview: [
      "Advex Direct is a B2B portal where vetted international education agencies submit, track and manage UK enrolments with 142 UK universities. It is a separate product, not a white-label of the CRM.",
      "My part was a focused set of features over July and August 2026 (14 commits). The rest of the product is the work of other engineers, and this page describes only my contributions.",
    ],
    problem: [
      "Applications that are waiting on an action need to be visible so they can be chased.",
      "Registrations need an approval step, and documents need to move between parties.",
      "Memoranda of understanding (MOUs) need to be tracked inside the portal.",
    ],
    contributions: [
      { title: "Chase dashboards", body: "Dashboards that surface applications waiting on an action so they can be followed up." },
      { title: "MOU tracking", body: "Tracking of memoranda of understanding inside the portal." },
      { title: "Document transfer", body: "Moving application documents between parties inside the portal." },
      { title: "Registration approvals and alerts", body: "An approval workflow for registrations on the portal, with alerts." },
    ],
    architecture: {
      caption:
        "Vetted agencies submit and track UK enrolments in the Advex Direct portal, which connects them with 142 UK universities. My features sit inside the portal.",
      stages: [
        { title: "Agencies", nodes: [{ label: "Vetted international education agencies", detail: "register, submit, track" }] },
        {
          title: "Advex Direct portal",
          nodes: [
            { label: "Registration approvals", emphasis: true },
            { label: "Document transfer", emphasis: true },
            { label: "MOU tracking", emphasis: true },
            { label: "Chase dashboards", emphasis: true },
          ],
        },
        { title: "Institutions", nodes: [{ label: "142 UK universities", detail: "enrolments" }] },
      ],
    },
    challenges: [],
    results: [
      "Four feature areas delivered in 14 commits between July and August 2026: chase dashboards, MOU tracking, document transfer and registration approvals.",
    ],
    principles: [],
    relatedResearch: [],
    relatedProjects: ["channel-partner-panel-crm"],
  },
  {
    slug: "adaptive-risk-gate",
    title: "Adaptive Risk Gate",
    tagline:
      "Research code for risk-controlled referral in chest radiograph AI: release findings only when a certified bound on missed-finding risk holds, refer the rest.",
    category: "Research",
    period: "2026",
    role: "Sole author",
    order: 2,
    featured: true,
    stack: ["Python", "PyTorch", "open_clip (BiomedCLIP)", "BiomedBERT", "scikit-learn"],
    cover: ["Image + history", "Calibrated heads", "Risk gate", "Release / refer"],
    links: [{ label: "AbdurRahman599/adaptive-risk-gate", href: "https://github.com/AbdurRahman599/adaptive-risk-gate", kind: "github" }],
    metrics: [
      { value: "72/72", label: "internal configurations met the risk target" },
      { value: "29.9%", label: "referred at burden target 0.03, vs 54.0% conformal" },
      { value: "0.776 → 0.835", label: "macro-AUROC with clinical history" },
    ],
    overview: [
      "Adaptive Risk Gate is the public research code behind my sole-author manuscript [J1], submitted to the Journal of Medical Imaging (SPIE) in November 2026.",
      "It trains calibrated chest radiograph classifiers on frozen BiomedCLIP image features and BiomedBERT clinical-history features, then picks a release threshold with Learn-then-Test risk control, so AI findings are released only when a statistically certified bound on severity-weighted missed-finding risk holds. Everything else is referred.",
    ],
    problem: [
      "A chest radiograph model with good average accuracy can still miss findings on the cases it handles alone. A deployment needs a stated risk level, and a measure of how many cases must be referred to a radiologist to meet it.",
      "That guarantee also has to be checked on independent datasets, not only on the development set.",
    ],
    contributions: [
      { title: "Encoders and heads", body: "Frozen BiomedCLIP (image) and BiomedBERT (clinical history from MIMIC-IV) features with logistic heads and temperature scaling." },
      { title: "Risk control", body: "Learn-then-Test with a Hoeffding–Bentkus bound at δ = 0.10 to certify the release threshold." },
      { title: "Baselines", body: "Conformal ambiguity and learning-to-defer baselines evaluated at the same targets." },
      { title: "Statistics", body: "Cross-fitting, 5,000-replicate paired bootstrap with Holm correction, subgroup audits, decision curves and queue simulation." },
    ],
    architecture: {
      caption:
        "A chest radiograph and the patient's clinical history are encoded by frozen biomedical encoders, scored by calibrated heads, and passed through a certified risk gate that either releases the AI findings or refers the patient.",
      stages: [
        {
          title: "Inputs",
          nodes: [
            { label: "Chest radiograph", detail: "MIMIC-CXR-JPG" },
            { label: "Clinical history", detail: "MIMIC-IV" },
          ],
        },
        {
          title: "Frozen encoders",
          nodes: [
            { label: "BiomedCLIP", detail: "image" },
            { label: "BiomedBERT", detail: "text" },
          ],
        },
        { title: "Calibrated heads", nodes: [{ label: "Logistic heads", detail: "temperature scaling" }] },
        { title: "Risk gate", nodes: [{ label: "Learn-then-Test", detail: "Hoeffding–Bentkus, δ = 0.10", emphasis: true }] },
        {
          title: "Decision",
          nodes: [
            { label: "Release findings", detail: "bound holds" },
            { label: "Refer to radiologist", detail: "otherwise" },
          ],
        },
      ],
    },
    challenges: [
      {
        challenge: "A risk guarantee tuned on one dataset may not transfer.",
        solution:
          "External evaluation on NIH ChestX-ray14 and CheXpert Plus. Direct transfer met 2/8 CheXpert Plus targets; after local recalibration all 8/8 were met, which is reported as is.",
      },
      {
        challenge: "Many configurations and comparisons inflate false discoveries.",
        solution: "Paired bootstrap (5,000 replicates) with Holm correction, and cross-fitting to avoid reusing calibration data.",
      },
    ],
    results: [
      "Risk targets met in 72/72 internal configurations (5,994 MIMIC patients) and 8/8 on 2,000 further patients.",
      "External: NIH ChestX-ray14 6/6; CheXpert Plus 8/8 after local recalibration (2/8 under direct transfer).",
      "At a burden target of 0.03 the policy referred 29.9% of patients, versus 54.0% for conformal ambiguity and 58–60% for learning-to-defer baselines.",
      "Clinical history raised macro-AUROC from 0.776 to 0.835.",
    ],
    principles: [
      "Report the guarantee and its cost together: a risk level means little without the referral rate it requires.",
      "Report transfer failures alongside the fix.",
    ],
    relatedResearch: ["J1"],
    relatedProjects: ["channel-partner-panel-crm"],
  },
  {
    slug: "kiddonest",
    title: "KiddoNest",
    tagline:
      "Solo full-stack e-commerce platform: Laravel 13 API and Vue 3 SPA with row-locked transactional checkout and server-to-server payment verification.",
    category: "Personal",
    period: "2026",
    role: "Solo developer",
    order: 4,
    featured: true,
    stack: ["Laravel 13", "Vue 3", "Pinia", "Tailwind CSS 4", "aamarPay"],
    cover: ["Vue 3 SPA", "Laravel 13 API", "Row-locked checkout", "aamarPay verify"],
    links: [],
    codeNote: "Private repository; no public code link.",
    metrics: [],
    overview: [
      "KiddoNest is an e-commerce platform I built alone in 2026: a Laravel 13 API with a Vue 3 single-page app (Pinia, Tailwind CSS 4).",
      "It covers the full shop: product variants, coupons, guest tracking, an admin dashboard with analytics, and SMS notifications.",
    ],
    problem: [
      "Two customers buying the last unit at the same time must not both succeed.",
      "A payment is only real once the gateway confirms it server to server, not when the browser says so.",
    ],
    contributions: [
      { title: "Transactional checkout", body: "Checkout runs in a database transaction with row locks, so stock cannot be oversold under concurrent orders." },
      { title: "Payment verification", body: "aamarPay payments are verified server to server before an order is marked paid." },
      { title: "Catalogue and promotions", body: "Product variants and coupons." },
      { title: "Operations", body: "Admin dashboard with analytics, guest tracking and SMS notifications." },
    ],
    architecture: {
      caption:
        "A Vue 3 SPA calls a Laravel 13 API. Checkout locks stock rows inside a transaction, and orders are marked paid only after server-to-server verification with aamarPay.",
      stages: [
        {
          title: "Client",
          nodes: [
            { label: "Vue 3 SPA", detail: "Pinia · Tailwind CSS 4" },
            { label: "Admin dashboard", detail: "analytics" },
          ],
        },
        { title: "API", nodes: [{ label: "Laravel 13 API", detail: "coupons · variants · guest tracking" }] },
        { title: "Checkout", nodes: [{ label: "Transaction + row locks", detail: "no overselling", emphasis: true }] },
        {
          title: "External",
          nodes: [
            { label: "aamarPay", detail: "server-to-server verification", emphasis: true },
            { label: "SMS", detail: "notifications" },
          ],
        },
      ],
    },
    challenges: [
      {
        challenge: "Concurrent orders for the same low-stock item.",
        solution: "Lock the affected stock rows inside the checkout transaction so the second order sees the updated quantity.",
      },
      {
        challenge: "Client-side payment callbacks can be forged or lost.",
        solution: "Confirm each payment with aamarPay server to server before changing the order state.",
      },
    ],
    results: ["A complete shop built solo: storefront, checkout, payments, promotions, admin analytics and notifications."],
    principles: [],
    relatedResearch: [],
    relatedProjects: ["ovenza"],
  },
  {
    slug: "ovenza",
    title: "Ovenza",
    tagline: "Bakery inventory and sales management in Laravel and MySQL, with OTP login, invoicing and PDF sales reports.",
    category: "Personal",
    period: "2024",
    role: "Developer",
    order: 5,
    featured: false,
    stack: ["Laravel", "MySQL", "PHP"],
    cover: ["OTP login", "Inventory · sales", "Invoices · PDF"],
    links: [{ label: "AbdurRahman599/Ovenza", href: "https://github.com/AbdurRahman599/Ovenza", kind: "github" }],
    metrics: [],
    overview: [
      "Ovenza is an inventory and sales management system for a bakery, built in Laravel with MySQL in 2024.",
      "It handles stock, sales and invoicing, with a sales dashboard and downloadable PDF sales reports, behind an OTP login.",
    ],
    problem: ["A bakery needs to track stock and sales, issue invoices and report on sales over time."],
    contributions: [
      { title: "Authentication", body: "OTP-based login." },
      { title: "Inventory and sales", body: "Stock and sales records with invoice generation." },
      { title: "Reporting", body: "A sales dashboard and PDF sales reports." },
    ],
    architecture: {
      caption: "A Laravel application with OTP login manages inventory and sales in MySQL and produces invoices, a dashboard and PDF reports.",
      stages: [
        { title: "Access", nodes: [{ label: "OTP login" }] },
        { title: "Application", nodes: [{ label: "Laravel app", detail: "inventory · sales", emphasis: true }] },
        { title: "Data", nodes: [{ label: "MySQL" }] },
        {
          title: "Outputs",
          nodes: [
            { label: "Invoices" },
            { label: "Sales dashboard" },
            { label: "PDF sales reports" },
          ],
        },
      ],
    },
    challenges: [],
    results: ["A working inventory, invoicing and reporting system; source code is public on GitHub."],
    principles: [],
    relatedResearch: [],
    relatedProjects: ["kiddonest"],
  },
];
