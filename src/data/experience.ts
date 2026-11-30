import type { ExperienceRole } from "@/types/content";

/** Verified roles, newest first. Source: facts.md. */
export const experience: ExperienceRole[] = [
  {
    id: "shabuj-global-education",
    title: "Software Engineer",
    organization: "Shabuj Global Education",
    location: "London, UK · hybrid from the Chattogram office",
    start: "Dec 2024",
    end: "Present",
    category: "Engineering",
    summary:
      "Core engineer on the Channel Partner Panel, a production student-recruitment CRM serving 867+ staff across 17 branches and managing 44,600+ leads, 5,180+ applications and 3,937 students. Second-largest contributor (820+ commits) and most pull requests opened on the team (91).",
    highlights: [
      "Designed the LLM document pipeline: multimodal classification and auto-renaming of every uploaded student document through a cross-vendor OpenRouter chain (Gemini 3.5 Flash-Lite → Claude Haiku 5.5 → GPT-5.4-mini) with Claude Sonnet 5.5 escalation and zero-retention routing; benchmarked 8 models on the production prompt, 2–4× lower cost per document and image latency 6.6 s → 2.4 s.",
      "Built the AI counsellor chat: grounded reply suggestions and FAQ auto-answers with hallucination guards, rate and cost caps, token logging and least-load chat ownership with SLA escalation.",
      "Led an admin-panel security and performance audit covering permission gaps, stored XSS, IDOR and SSRF, login throttling and one-time password-reset tokens; cut the Users page from 110–170 database queries to a handful.",
      "Owned the mandatory-acknowledgement action-alert engine, lead de-duplication across three ingestion paths (5,329 duplicates flagged, 14% of leads), unified activity logging, and the first GitHub Actions deploy pipelines.",
      "On Advex Direct, a B2B portal connecting vetted international education agencies with 142 UK universities: built chase dashboards, MOU tracking, document transfer and registration approvals.",
      "Daily agentic, AI-assisted development with Claude Code, Codex and GitHub Copilot; authored a custom Claude Code skill and Copilot agents for security auditing, QA test writing and API analysis.",
    ],
    links: [
      { label: "app.shabujglobal.com", href: "https://app.shabujglobal.com", kind: "live", note: "production app, staff login" },
      { label: "app.advexdirect.com", href: "https://app.advexdirect.com", kind: "live", note: "production app" },
    ],
    stack: ["Laravel 11", "PHP 8.2", "Vue 3", "Pinia", "Vuetify", "Redis", "Reverb", "MySQL", "Docker", "GitHub Actions"],
    publicationIds: [],
  },
  {
    id: "ai-hseas-lab",
    title: "Researcher",
    organization: "ResearchBuddyAI · AI-HSEAS Lab",
    organizationNote: "Applied AI for Health, Speech, Environment and Autonomous Systems",
    location: "Remote",
    start: "May 2026",
    end: "Present",
    category: "Research",
    summary:
      "Proposed and led RAVE [J2], a risk-gated ANSWER / ASK / DEFER framework that decides per study whether to report from the frontal chest radiograph, request the lateral view, or defer to a radiologist. Wrote the code and the initial manuscript.",
    highlights: [
      "Frozen BiomedCLIP ViT-B/16 encoder with a label-conditioned head (asymmetric loss), temperature scaling, split conformal prediction, conformal risk control and a learned view gate for frontal–lateral fusion.",
      "On 40,005 MIMIC-CXR studies (11,749 patients, 14 findings, patient-disjoint splits): macro AUROC 0.748 (95% CI 0.729–0.771), a 9.1% relative gain over DenseNet-121, and 90.2% empirical conformal coverage at a 90% target.",
    ],
    links: [],
    stack: ["PyTorch", "open_clip (BiomedCLIP)", "Conformal prediction"],
    publicationIds: ["J2"],
  },
  {
    id: "iiuc-researcher",
    title: "Undergraduate Researcher",
    organization: "Dept. of CSE, International Islamic University Chittagong",
    organizationNote: "Supervisor: Dr. Muhammed Jamshed Alam Patwary",
    location: "Chattogram, Bangladesh",
    start: "Sep 2023",
    end: "Mar 2024",
    category: "Research",
    summary:
      "Combined ensemble learning with self-training to use unlabeled social media text for stress detection, with explainable AI to expose the model's reasoning. Reached 91.67% accuracy; published as a first-author Springer paper [C1].",
    highlights: [],
    links: [],
    stack: ["Python", "scikit-learn", "Explainable AI"],
    publicationIds: ["C1"],
  },
  {
    id: "iiuc-ta",
    title: "Undergraduate Teaching Assistant",
    organization: "Dept. of CSE, International Islamic University Chittagong",
    location: "Chattogram, Bangladesh",
    start: "Jul 2022",
    end: "Jan 2023",
    category: "Teaching",
    summary:
      "Ran study sessions and office hours, graded assignments and examinations, and gave written feedback in undergraduate CSE courses.",
    highlights: [],
    links: [],
    stack: [],
    publicationIds: [],
  },
];
