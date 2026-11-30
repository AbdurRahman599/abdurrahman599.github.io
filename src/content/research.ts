import type { Publication } from "@/types/content";

/**
 * Publications and manuscripts. Status rules (enforced by tests):
 * - Only C1 is published and peer reviewed.
 * - J1 and J2 are submitted manuscripts: never call them published or peer reviewed.
 * - RAVE (J2): no workload-reduction claim.
 */
export const publications: Publication[] = [
  {
    id: "J1",
    slug: "referral-workload-missed-finding-risk",
    title: "Referral workload at specified missed-finding risk for chest radiograph AI across datasets",
    shortTitle: "Referral workload at specified missed-finding risk",
    status: "Submitted",
    statusLabel: "Submitted — Journal of Medical Imaging (SPIE), Nov 2026",
    venue: "Journal of Medical Imaging (SPIE)",
    year: 2026,
    authors: [{ name: "Abdur Rahman", self: true, note: "sole and corresponding author" }],
    authorRole: "Sole and corresponding author: study design, code, analysis and manuscript.",
    peerReviewed: false,
    summary:
      "A referral policy for chest radiograph AI that releases findings only when a statistically certified bound on severity-weighted missed-finding risk holds, and refers every other patient to a radiologist. The study measures how much referral workload that guarantee costs, compares it with conformal and learning-to-defer baselines, and checks whether it holds on two external datasets.",
    question:
      "At a specified missed-finding risk, how many chest radiographs must an AI system refer for human reading, and does the risk guarantee hold when the policy moves to another dataset?",
    motivation: [
      "Average accuracy does not say what happens on the cases an AI system handles without a radiologist. A deployable policy needs a stated risk level for those cases, and an honest count of how many cases must be referred to meet it.",
      "The study therefore reports the guarantee and its workload cost together, against baselines evaluated at the same targets, and repeats the check on external data.",
    ],
    method: [
      "Encode each chest radiograph with a frozen BiomedCLIP image encoder and the clinical history (MIMIC-IV) with a frozen BiomedBERT text encoder.",
      "Fit logistic heads on the frozen features and calibrate them with temperature scaling.",
      "Choose the release threshold with Learn-then-Test risk control (Hoeffding–Bentkus bound, δ = 0.10), so that severity-weighted missed-finding risk stays within the target.",
      "Compare against conformal ambiguity and learning-to-defer baselines at the same targets.",
    ],
    guarantee: {
      expression: "P( R(λ̂) ≤ α ) ≥ 1 − δ,  δ = 0.10",
      explanation:
        "Learn-then-Test picks the release threshold λ̂ so that, with probability at least 1 − δ over the calibration data, the severity-weighted missed-finding risk R stays at or below the target α.",
    },
    methodDiagram: {
      caption:
        "Image and clinical-history features from frozen encoders feed calibrated heads; a Learn-then-Test risk gate releases findings when the certified bound holds and refers the patient otherwise.",
      stages: [
        { title: "Inputs", nodes: [{ label: "Chest radiograph" }, { label: "Clinical history" }] },
        { title: "Encoders (frozen)", nodes: [{ label: "BiomedCLIP" }, { label: "BiomedBERT" }] },
        { title: "Heads", nodes: [{ label: "Logistic + temperature scaling" }] },
        { title: "Risk control", nodes: [{ label: "Learn-then-Test", detail: "Hoeffding–Bentkus", emphasis: true }] },
        { title: "Decision", nodes: [{ label: "Release" }, { label: "Refer" }] },
      ],
    },
    datasets: [
      { name: "MIMIC-CXR-JPG / MIMIC-CXR 2.1.0", note: "Development and internal evaluation" },
      { name: "MIMIC-IV 3.1", note: "Clinical history linked to the radiographs" },
      { name: "NIH ChestX-ray14", note: "External evaluation" },
      { name: "CheXpert Plus", note: "External evaluation" },
    ],
    setup: [
      "Cross-fitting to keep threshold selection separate from evaluation.",
      "5,000-replicate paired bootstrap with Holm correction for multiple comparisons.",
      "Subgroup audits, decision curves and queue simulation.",
    ],
    results: [
      { value: "72/72", label: "internal configurations met the risk target (5,994 MIMIC patients); 8/8 on 2,000 more" },
      { value: "29.9%", label: "referred at burden target 0.03, vs 54.0% (conformal) and 58–60% (learning-to-defer)" },
      { value: "6/6 · 8/8", label: "targets met on NIH ChestX-ray14 and on CheXpert Plus after local recalibration" },
      { value: "0.776 → 0.835", label: "macro-AUROC when clinical history is added" },
    ],
    resultNotes: [
      "CheXpert Plus met 2/8 targets under direct transfer; 8/8 after local recalibration.",
      "Subgroup audits: 77/80 (MIMIC) and 78/80 (CheXpert Plus).",
    ],
    limitations: [
      "Retrospective study: the policy was not run prospectively in a reading workflow.",
      "Labels are derived from radiology reports, not from adjudicated reads.",
      "Referral workload and costs are modeled, not measured in clinical practice.",
      "Transfer to CheXpert Plus required local recalibration.",
    ],
    links: [{ label: "Code: adaptive-risk-gate", href: "https://github.com/AbdurRahman599/adaptive-risk-gate", kind: "github" }],
    citation:
      "Rahman, A. Referral workload at specified missed-finding risk for chest radiograph AI across datasets. Manuscript submitted to the Journal of Medical Imaging (SPIE), Nov 2026.",
    keywords: ["Risk control", "Learn-then-Test", "Selective prediction", "Chest radiograph", "External validation"],
    relatedProject: "adaptive-risk-gate",
  },
  {
    id: "J2",
    slug: "rave-risk-aware-view-evaluation",
    title: "RAVE: Risk Aware View Evaluation Framework for Chest Radiograph",
    shortTitle: "RAVE: Risk Aware View Evaluation",
    status: "Submitted",
    statusLabel: "Submitted — Academic Radiology (Elsevier), Nov 2026",
    venue: "Academic Radiology (Elsevier)",
    year: 2026,
    authors: [
      { name: "Abdur Rahman", self: true, note: "first author" },
      { name: "M. N. Mowla", note: "corresponding author" },
    ],
    authorRole: "First author: proposed the framework, wrote the code and the initial manuscript.",
    affiliation: "AI-HSEAS Lab, ResearchBuddyAI",
    peerReviewed: false,
    summary:
      "A risk-gated framework that decides, for each chest radiograph study, whether to ANSWER from the frontal view, ASK for the lateral view, or DEFER to a radiologist, using a frozen BiomedCLIP encoder, calibrated predictions and conformal methods.",
    question:
      "Can a calibrated model decide per study when the frontal radiograph is enough, when the lateral view is worth requesting, and when the case should go to a radiologist?",
    motivation: [
      "Chest radiograph studies often include a lateral view alongside the frontal one. A system that knows when its frontal-only answer is uncertain could ask for the extra view or step aside, instead of answering every case the same way.",
      "RAVE makes that routing explicit (ANSWER, ASK, DEFER) and attaches calibrated uncertainty to it.",
    ],
    method: [
      "Frozen BiomedCLIP ViT-B/16 image encoder with a label-conditioned head trained with an asymmetric loss.",
      "Temperature scaling for calibration.",
      "Split conformal prediction (α = 0.1) and conformal risk control to drive the ANSWER / ASK / DEFER routing.",
      "A learned view gate for frontal and lateral fusion.",
      "Patient-level bootstrap for confidence intervals.",
    ],
    methodDiagram: {
      caption:
        "The frontal radiograph is encoded and scored with calibrated, conformal outputs; a risk gate answers, asks for the lateral view (fused through a learned view gate), or defers to a radiologist.",
      stages: [
        { title: "Input", nodes: [{ label: "Frontal radiograph" }] },
        { title: "Encoder (frozen)", nodes: [{ label: "BiomedCLIP ViT-B/16" }] },
        { title: "Head", nodes: [{ label: "Label-conditioned", detail: "asymmetric loss · temperature scaling" }] },
        { title: "Uncertainty", nodes: [{ label: "Conformal", detail: "split CP · risk control", emphasis: true }] },
        { title: "Route", nodes: [{ label: "ANSWER" }, { label: "ASK lateral", detail: "view-gated fusion" }, { label: "DEFER" }] },
      ],
    },
    datasets: [
      { name: "MIMIC-CXR", note: "40,005 studies, 11,749 patients, 14 labels, patient-disjoint splits" },
    ],
    setup: [
      "Patient-disjoint development splits within MIMIC-CXR.",
      "CNN baselines: DenseNet-121, ConvNeXt-T, ResNet-50, EfficientNet-B0, MobileNet-V3.",
      "Patient-level bootstrap confidence intervals.",
    ],
    results: [
      { value: "0.748", label: "macro AUROC (95% CI 0.729–0.771)" },
      { value: "+9.1%", label: "relative gain over DenseNet-121 (0.685), the strongest CNN baseline" },
      { value: "90.2%", label: "empirical conformal coverage at a 90% target" },
      { value: "1.27", label: "mean conformal set size" },
    ],
    resultNotes: ["Also outperformed ConvNeXt-T, ResNet-50, EfficientNet-B0 and MobileNet-V3 on macro AUROC."],
    limitations: [
      "Exploratory development evidence on internal, patient-disjoint MIMIC-CXR splits.",
      "No external validation yet.",
      "The three-way ANSWER / ASK / DEFER policy performed similarly to a binary answer/defer gate, so the work makes no claim that the lateral-view request reduces workload.",
    ],
    links: [],
    citation:
      "Rahman, A., & Mowla, M. N. RAVE: Risk Aware View Evaluation Framework for Chest Radiograph. Manuscript submitted to Academic Radiology (Elsevier), Nov 2026.",
    keywords: ["Conformal prediction", "Selective prediction", "Multi-view fusion", "Chest radiograph", "BiomedCLIP"],
  },
  {
    id: "C1",
    slug: "semi-supervised-ensemble-explainable-stress-detection",
    title: "A Semi-supervised Ensemble Approach for Explainable AI-Driven Detection of Stress in Social Media Textual Data",
    shortTitle: "Semi-supervised ensemble for explainable stress detection",
    status: "Published",
    statusLabel: "Published — Springer LNNS vol. 1798, BIM 2025, pp. 194–207",
    venue:
      "Proc. 3rd International Conference on Big Data, IoT and Machine Learning (BIM 2025), Lecture Notes in Networks and Systems, vol. 1798, Springer, Cham",
    year: 2026,
    authors: [
      { name: "Abdur Rahman", self: true, note: "first author" },
      { name: "M. J. A. Patwary" },
    ],
    authorRole: "First author. Grew out of my B.Sc. thesis, supervised by Dr. Muhammed Jamshed Alam Patwary.",
    affiliation: "Dept. of CSE, International Islamic University Chittagong",
    peerReviewed: true,
    summary:
      "Stress detection in social media text that combines ensemble learning with self-training to make use of unlabeled text, and uses explainable AI to show which signals drive each prediction. The approach reached 91.67% accuracy.",
    question: "Can unlabeled social media text improve stress detection while keeping the model's decisions explainable?",
    motivation: [
      "Labelled examples of stress in social media text are limited, while unlabeled text is plentiful. Semi-supervised learning can use the unlabeled part; explainable AI makes the resulting predictions inspectable.",
    ],
    method: [
      "An ensemble of classifiers over social media text.",
      "Self-training (semi-supervised learning) to bring unlabeled text into training.",
      "Explainable AI techniques to expose the reasoning behind predictions.",
    ],
    datasets: [{ name: "Social media text", note: "Labelled and unlabeled text; see the paper for dataset details" }],
    setup: [],
    results: [{ value: "91.67%", label: "accuracy" }],
    resultNotes: [],
    limitations: [],
    limitationsNote: "The published paper discusses scope and limitations in full; this page does not paraphrase them.",
    links: [{ label: "DOI 10.1007/978-3-032-15346-3_14", href: "https://doi.org/10.1007/978-3-032-15346-3_14", kind: "doi" }],
    doi: "10.1007/978-3-032-15346-3_14",
    pages: "194–207",
    series: { name: "Lecture Notes in Networks and Systems", volume: "1798", publisher: "Springer, Cham" },
    citation:
      "Rahman, A., & Patwary, M. J. A. (2026). A Semi-supervised Ensemble Approach for Explainable AI-Driven Detection of Stress in Social Media Textual Data. In Proc. 3rd International Conference on Big Data, IoT and Machine Learning (BIM 2025), Lecture Notes in Networks and Systems, vol. 1798, pp. 194–207. Springer, Cham. https://doi.org/10.1007/978-3-032-15346-3_14",
    keywords: ["Semi-supervised learning", "Ensemble learning", "Explainable AI", "NLP", "Mental health"],
  },
];
