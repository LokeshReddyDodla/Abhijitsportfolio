// Single source of truth for all content. Mirrors the Profile Dossier.

export const profile = {
  name: "Dr. Abhijit Bhograj",
  initials: "AB",
  title: "DM Endocrinologist · Diabetologist · Obesity Medicine Specialist",
  shortTitle: "DM Endocrinologist · Bangalore",
  positioning:
    "Precision endocrinology for diabetes, obesity & thyroid",
  hospital: "Manipal Hospitals (Hebbal) · Founder, AiHealth.clinic",
  city: "Bangalore, India",

  phones: {
    primary: "+91 70225 84111",
    primaryTel: "+917022584111",
    clinic: "080 2361 6666",
    clinicTel: "+918023616666",
    manipal: "1800 102 4647",
    manipalTel: "+911800102464",
  },

  email: "contact@drabhijitbhograj.com",
  bookingUrl: "https://share.google/OjwuSc13fmkjSozH4",
  photoUrl:
    "https://content.jdmagicbox.com/v2/comp/bangalore/k1/080pxx80.xx80.200701224125.q8k1/catalogue/dr-abhijit-bhograj-rmv-extension-bangalore-endocrinologists-no0a8tzkcj-250.jpg",
  linkedin: "https://www.linkedin.com/in/dr-abhijit-bhograj-171a8493/",
  aiHealthUrl: "https://aihealth.clinic",
  websiteUrl: "https://drabhijitbhograj.com",

  awards: [
    "ET Inspiring Endocrinologist 2019",
    "Heal Foundation Startup of the Year 2021",
    "Diabetologist of the Year — South 2023",
  ],

  stats: [
    { value: "300K+", label: "Patients treated" },
    { value: "18", label: "Years of practice" },
    { value: "400+", label: "Free medical camps" },
    { value: "10+", label: "Publications" },
    { value: "4", label: "Clinical trials (PI)" },
    { value: "3", label: "Textbook chapters" },
  ],

  glp1: [
    { drug: "Ozempic", weightLoss: 15 },
    { drug: "Wegovy", weightLoss: 16 },
    { drug: "Mounjaro", weightLoss: 22 },
  ],

  qualifications: [
    {
      degree: "MBBS",
      institution: "JSS Medical College, Mysuru",
      year: "2008",
    },
    {
      degree: "MD (Internal Medicine)",
      institution: "JSS University, Mysuru",
      year: "2012",
    },
    {
      degree: "DM (Endocrinology)",
      institution: "M. S. Ramaiah Medical College, Bengaluru",
      year: "2016",
    },
  ],

  timeline: [
    {
      period: "2007 – 2015",
      title: "Medical training",
      detail:
        "MBBS (JSS Mysuru) → MD Internal Medicine (JSS Mysuru) → DM Endocrinology (M. S. Ramaiah, Bengaluru). Triple specialty formation across a decade.",
    },
    {
      period: "Since 2007",
      title: "Rural service — T. Begur Village",
      detail:
        "Specialist care at Padmashri Dr. B. Ramana Rao’s rural clinic. Over 400 free medical camps for underserved populations in Karnataka.",
    },
    {
      period: "2016 – 2019",
      title: "Columbia Asia Hospitals — Consultant Endocrinologist",
      detail:
        "Specialist endocrinology practice across Hebbal and Yeshwanthpur units; established reputation as one of Bangalore’s leading endocrinologists.",
    },
    {
      period: "2018 – 2022",
      title: "Co-founder, 7Sugar",
      detail:
        "IoT-enabled digital therapeutics platform with Sensai Healthcare Inc. Combined personalised diabetes care, AI, and video consultation.",
    },
    {
      period: "2019 – Present",
      title: "Manipal Hospitals (Hebbal) — Department Head",
      detail:
        "Heading endocrinology at one of Bangalore’s premier hospitals; principal investigator on four international clinical trials.",
    },
    {
      period: "2024 – Present",
      title: "Founder, AiHealth.clinic",
      detail:
        "Clinical-intelligence platform combining CGM, lifestyle, and EHR data. Proprietary MMIQ Agentic AI score and Doctor-in-the-Loop protocol.",
    },
  ],

  conditions: [
    {
      slug: "glp1",
      anchor: "glp1",
      to: "/glp1-weight-loss-bangalore",
      title: "GLP-1 weight loss",
      tagline: "Semaglutide & tirzepatide programmes",
      summary:
        "Endocrinologist-prescribed semaglutide (Ozempic / Wegovy) and tirzepatide (Mounjaro), with full metabolic assessment and CGM-guided monitoring.",
      bullets: [
        "Comprehensive metabolic assessment before starting",
        "Hormonal root-cause analysis — thyroid, insulin, cortisol",
        "Structured dose escalation to manage side-effects",
        "CGM-guided long-term monitoring",
      ],
    },
    {
      slug: "diabetes",
      anchor: "diabetes",
      to: "/conditions#diabetes",
      title: "Diabetes management",
      tagline: "Type 1 · Type 2 · gestational",
      summary:
        "Advanced CGM interpretation, insulin optimisation, and AI-assisted monitoring for the prevention and reversal of diabetes complications.",
      bullets: [
        "Type 1, Type 2, and gestational diabetes",
        "Continuous Glucose Monitoring (CGM) interpretation",
        "Insulin optimisation and basal-bolus regimens",
        "Diabetes reversal protocols for early-stage T2D",
      ],
    },
    {
      slug: "thyroid",
      anchor: "thyroid",
      to: "/conditions#thyroid",
      title: "Thyroid disorders",
      tagline: "Hypo · hyper · nodules · cancer",
      summary:
        "Precision diagnosis and management — including T4-to-T3 conversion analysis to fine-tune treatment beyond just normalising TSH.",
      bullets: [
        "Hypothyroidism with optimal levothyroxine dosing",
        "Hyperthyroidism / Graves' disease",
        "Thyroid nodule and cancer evaluation",
        "Hashimoto's thyroiditis with antibody analysis",
      ],
    },
    {
      slug: "pcos",
      anchor: "pcos",
      to: "/conditions#pcos",
      title: "PCOS & hormonal",
      tagline: "Root-cause endocrine evaluation",
      summary:
        "Evaluating the insulin–androgen–cortisol–thyroid axis to identify the dominant driver and treat the root cause, not just the symptoms.",
      bullets: [
        "Insulin resistance assessment & treatment",
        "Androgen and reproductive hormone profiling",
        "Adrenal & pituitary disorder evaluation",
        "Lifestyle, nutrition, and pharmacological strategy",
      ],
    },
  ],

  trials: ["Indian Phenotype Registry", "ARISE", "INHERIT", "REMOLUTION"],

  publications: [
    {
      title: "TIR Consensus Paper",
      venue: "Diabetes Therapy, 2023",
      meta: "22 citations · Altmetric 35 · Co-authored with Prof. V. Mohan",
      summary:
        "Expert consensus on Time-in-Range targets and CGM interpretation in people with diabetes — Indian perspective. Among the most cited Indian diabetes papers of 2023.",
      links: [
        {
          label: "Springer",
          url: "https://link.springer.com/article/10.1007/s13300-022-01355-4",
        },
        { label: "PubMed", url: "https://pubmed.ncbi.nlm.nih.gov/36705888/" },
      ],
    },
    {
      title: "Point of Care Testing for Endocrine Disorders",
      venue: "ESI Textbook of Endocrinology · Chapter 121",
      summary:
        "Comprehensive chapter on point-of-care diagnostic methods for endocrine conditions in the Endocrine Society of India’s definitive textbook.",
    },
    {
      title: "Virtual Diabetes Clinic and Digital Practice Guidelines",
      venue: "ESI Textbook of Endocrinology · Chapter 130",
      summary:
        "Guidelines for establishing virtual diabetes clinics — frameworks for remote monitoring, telemedicine standards in endocrine care.",
    },
    {
      title: "Diabetes and Obesity — Future Directions and Research",
      venue: "RSSDI Textbook of Diabetes",
      summary:
        "Innovations in prevention and care, digital health and technology in diabetes, policy recommendations and research gaps.",
    },
  ],

  press: [
    { outlet: "The Hindu" },
    { outlet: "Indian Express" },
    { outlet: "The Week" },
    { outlet: "APN News" },
    { outlet: "Medicircle" },
    { outlet: "DocTube" },
  ],

  faqs: [
    {
      q: "What conditions does Dr. Bhograj treat?",
      a: "Diabetes (Type 1, Type 2, gestational), obesity, thyroid disorders (hypothyroidism, hyperthyroidism, thyroid nodules), PCOS, adrenal disorders, pituitary conditions, bone and calcium metabolism disorders, and rare endocrine tumours.",
      cat: "Diabetes",
    },
    {
      q: "How much weight can I lose with Ozempic or Mounjaro?",
      a: "Clinical trials show 15–22% body-weight reduction with GLP-1 receptor agonists like semaglutide (Wegovy) and tirzepatide (Mounjaro) across 68–72 weeks under specialist supervision.",
      cat: "GLP-1",
    },
    {
      q: "What is a metabolic assessment before starting weight loss?",
      a: "A comprehensive evaluation that goes beyond BMI. We look at thyroid function, insulin resistance, cortisol, sex hormones, lipid and liver panels, and inflammatory markers to find the hormonal root cause of weight gain.",
      cat: "Obesity",
    },
    {
      q: "What are the side effects of GLP-1 medications and how are they managed?",
      a: "The most common are gastrointestinal — nausea, reduced appetite, occasional vomiting — typically resolving within 4–6 weeks. We use a structured dose-escalation protocol, starting low and titrating gradually.",
      cat: "GLP-1",
    },
    {
      q: "Can Type 2 diabetes be reversed with the right treatment?",
      a: "Early-stage T2D can achieve remission via aggressive metabolic intervention — targeted weight loss, GLP-1 therapy, structured lifestyle change, and close endocrinologist monitoring.",
      cat: "Diabetes",
    },
    {
      q: "How does CGM monitoring improve diabetes management?",
      a: "CGM provides real-time glucose data every 5 minutes, replacing periodic fingerprick tests with a complete metabolic picture. We use it to identify hidden spikes, optimise Time-in-Range, and detect patterns missed by HbA1c-only management.",
      cat: "Diabetes",
    },
    {
      q: "How is hypothyroidism treated by an endocrinologist?",
      a: "We evaluate TSH, Free T4, Free T3, and thyroid antibodies — and importantly, the T4-to-T3 conversion. Many patients remain symptomatic on standard levothyroxine because dosing is not optimised for their physiology.",
      cat: "Thyroid",
    },
    {
      q: "Can PCOS be managed by an endocrinologist?",
      a: "PCOS is fundamentally an endocrine-metabolic disorder. We evaluate insulin resistance, androgens, cortisol, and thyroid function to identify the dominant driver and treat the root cause — not just symptoms.",
      cat: "Thyroid",
    },
    {
      q: "What is AiHealth.clinic?",
      a: "AiHealth.clinic is India’s first AI-powered precision-health platform for diabetes and obesity. It assists doctors in monitoring patients, interpreting labs, predicting complications, and personalising treatment.",
      cat: "AI",
    },
    {
      q: "What is the Doctor-in-the-Loop Protocol?",
      a: "AI handles data analysis, risk scoring, and routine monitoring. The physician makes every clinical decision. Speed and scale of AI with the judgement and accountability of an experienced specialist.",
      cat: "AI",
    },
    {
      q: "How do I book an appointment in Bangalore?",
      a: "Call +91 70225 84111 or 080 2361 6666, visit AiHealth Clinic at 94/H, 9th Cross, 13th Main, RMV Extension, Bangalore 560 080, or use AiHealth.clinic for digital consultations. Available Monday to Saturday.",
      cat: "Appointments",
    },
    {
      q: "Is online / teleconsultation available?",
      a: "Yes. Dr. Bhograj offers digital consultations through AiHealth.clinic for patients across India.",
      cat: "Appointments",
    },
  ],

  locations: [
    {
      name: "AiHealth Clinic",
      address:
        "94/H, 9th Cross, 13th Main, RMV Extension, Bangalore 560 080",
      hours: [
        "Mon – Fri: 12:30 – 13:45 & 16:00 – 17:30",
        "Sat: 12:30 – 14:00",
      ],
      fee: "₹1,000",
      phones: ["+91 70225 84111", "080 2361 6666"],
      isPrimary: true,
    },
    {
      name: "Manipal Hospitals — Hebbal",
      address:
        "Kirloskar Business Park, Bellary Road (opposite Dairy Farm; near Esteem Mall), Bangalore",
      hours: ["Mon – Sat: 09:00 – 10:00"],
      fee: "₹1,090",
      phones: ["1800 102 4647", "080 2361 6666"],
      isPrimary: false,
    },
  ],
};

export type FaqCategory =
  | "All"
  | "Diabetes"
  | "Obesity"
  | "GLP-1"
  | "Thyroid"
  | "AI"
  | "Appointments";
