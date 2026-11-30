/**
 * Profile facts. Source of truth: the CV facts file (facts.md) maintained with
 * the CV. Do not add claims here that are not backed by that file.
 * There is intentionally no phone number anywhere on this site.
 */
export const profile = {
  name: "Abdur Rahman",
  initials: "AR",
  role: "Software Engineer · Trustworthy Medical-Imaging AI",
  shortRole: "Software Engineer & AI Researcher",
  location: "Chattogram, Bangladesh",
  email: "abdurrahman.cse.iiuc@gmail.com",
  orcid: "0009-0005-5495-5405",
  headline: ["Reliable software.", "Trustworthy AI."],
  intro:
    "I'm Abdur Rahman, a software engineer in Chattogram, Bangladesh. I help build a production student-recruitment CRM used by 867+ staff across 17 branches, including its LLM document pipeline and security hardening. As a researcher, I study when medical-imaging AI should answer and when it should hand a chest radiograph back to a radiologist: risk control, conformal prediction and selective prediction.",
  availability:
    "Open to funded MS/PhD positions in trustworthy medical AI, research collaborations and engineering roles.",
  openTo: ["Funded MS/PhD positions in trustworthy medical AI", "Research collaborations", "Software & LLM engineering roles"],
  now: [
    { label: "Engineering", value: "Software Engineer, Shabuj Global Education" },
    { label: "Research", value: "Researcher, AI-HSEAS Lab · ResearchBuddyAI" },
  ],
  photo: {
    src: "/images/profile.jpg",
    width: 400,
    height: 400,
    alt: "Portrait of Abdur Rahman",
  },
  documents: {
    resume: "/documents/Abdur_Rahman_Resume.pdf",
    academicCv: "/documents/Abdur_Rahman_Academic_CV.pdf",
  },
  researchInterests: [
    "Trustworthy and risk-aware machine learning for medical imaging",
    "Selective prediction and human–AI deferral",
    "Uncertainty quantification and conformal methods",
    "Explainable AI",
    "Clinical evaluation and reliability of AI systems",
  ],
  /** Static evidence figures (not animated counters). */
  evidence: [
    { value: "3", label: "first- or sole-author papers: 1 published (Springer), 2 journal submissions" },
    { value: "4", label: "clinical imaging datasets: MIMIC-CXR, MIMIC-IV, CheXpert Plus, NIH ChestX-ray14" },
    { value: "867+", label: "staff users on the production CRM I help build" },
    { value: "820+", label: "commits; second-largest contributor on the CRM team" },
  ],
  education: {
    degree: "B.Sc. in Computer Science and Engineering",
    institution: "International Islamic University Chittagong (IIUC)",
    period: "Apr 2019 – Mar 2024",
    result: "CGPA 3.584 / 4.00",
    notes: [
      "Merit-based tuition fee waivers awarded on CGPA.",
      "Thesis: a semi-supervised ensemble approach for explainable AI-driven detection of stress in social media text, supervised by Dr. Muhammed Jamshed Alam Patwary. Published as a first-author Springer LNNS paper [C1].",
    ],
  },
  certifications: [
    "PhysioNet credentialed data access (MIMIC)",
    "Web Development with PHP, Laravel & Vue.js — OSTAD",
    "Comprehensive Data Science Bootcamp Using Python",
  ],
  honours: [
    "Merit-based tuition fee waivers, IIUC",
    "Champion, Content Writing Contest",
    "500+ problems solved on LeetCode, Codeforces and HackerRank",
  ],
  activities: ["Bdapps National Hackathon", "AI Hackathon (Liberate Labs)", "Social Leadership Hackathon"],
  languages: [
    { name: "Bangla", level: "Native" },
    { name: "English", level: "Professional — IELTS Academic 6.5, no band below 6.0; English-medium instruction certificate" },
  ],
} as const;

export type Profile = typeof profile;
