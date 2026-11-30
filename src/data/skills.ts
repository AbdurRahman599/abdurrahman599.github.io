import type { SkillGroup } from "@/types/content";

/** Grouped skills, no proficiency bars. Mirrors the CV skills section. */
export const skillGroups: SkillGroup[] = [
  {
    title: "Machine learning",
    items: ["PyTorch", "Hugging Face Transformers", "open_clip (BiomedCLIP)", "BiomedBERT", "timm", "scikit-learn", "NumPy", "pandas", "SciPy", "Matplotlib"],
  },
  {
    title: "Methods",
    items: [
      "Selective prediction & learning-to-defer",
      "Conformal prediction & risk control (Learn-then-Test)",
      "Calibration",
      "Bootstrap inference with multiplicity correction",
      "Subgroup audits",
      "Decision-curve analysis",
      "Semi-supervised learning",
      "Explainable AI",
    ],
  },
  {
    title: "Clinical data",
    items: ["MIMIC-CXR", "MIMIC-IV", "CheXpert Plus", "NIH ChestX-ray14", "pydicom", "PhysioNet credentialed access"],
  },
  {
    title: "LLM systems",
    items: [
      "Prompt engineering",
      "Structured JSON output",
      "Cross-vendor orchestration & fallback (OpenRouter; Gemini, Claude, GPT)", "Model benchmarking (cost, latency)",
      "Grounding & hallucination safeguards",
      "Token & cost monitoring",
      "Agentic development (Claude Code, Codex, Copilot custom agents)",
    ],
  },
  {
    title: "Backend",
    items: ["PHP", "Laravel", "REST APIs", "WebSockets (Reverb)", "Redis queues", "Sanctum", "RBAC", "MySQL", "Gmail API", "Expo push"],
  },
  {
    title: "Frontend",
    items: ["Vue 3", "Pinia", "Vuetify", "Tailwind CSS", "Vite", "JavaScript"],
  },
  {
    title: "Languages & tools",
    items: ["Python", "PHP", "JavaScript", "Java", "C/C++", "SQL", "Docker", "GitHub Actions", "Git", "PHPUnit", "Vitest", "Postman"],
  },
];
