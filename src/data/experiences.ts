// ─── Pengalaman Kerja (digunakan di About section — ringkas) ───────────────────

export const experiences = [
  {
    year: "Featured",
    title: "Data Analyst | PT Bank Syariah Indonesia (Persero) Tbk.",
    desc: "Turn raw, messy data into scoring engines, KPI models, and dashboards people can actually trust.",
  },
  {
    year: "Featured",
    title: "IT Staff | Kementerian Pertahanan Indonesia.",
    desc: "Helping daily administration task and making a system assesment for Defense Industry around Indonesia.",
  },
];

// ─── Statistik ─────────────────────────────────────────────────────────────────

export const stats = [
  { value: 6, suffix: "+", label: "Projects Built" },
  { value: 10, suffix: "+", label: "Tools & Frameworks" },
  { value: 3, suffix: "", label: "Focus Areas — Dev, AI, Data" },
];

// ─── Experience Timeline (digunakan di Experience section — detail) ─────────────

export type ExperienceStatus = "Current" | "Completed" | "Internship" | "Freelance";

export interface ExperienceItem {
  year: string;
  company: string;
  role: string;
  description: string;
  technologies: string[];
  status: ExperienceStatus;
}

export const experienceTimeline: ExperienceItem[] = [
  {
    year: "2025 — 2026",
    company: "PT Bank Syariah Indonesia",
    role: "Internship Data Analyst",
    description:
      "Building KPI scoring engines, performance dashboards, and data-driven evaluation tools for BSI Regional XI Kalimantan branch network.",
    technologies: ["Software Developer", "Data Analyst"],
    status: "Completed",
  },
  {
    year: "2024",
    company: "JogjaMlaku",
    role: "UI Designer",
    description:
      "Designed the full user interface for a Jogjakarta tourism web platform — from wireframes to high-fidelity prototypes focused on accessibility and local culture.",
    technologies: ["UI Designer"],
    status: "Freelance",
  },
  {
    year: "2024",
    company: "Kementerian Pertahanan RI",
    role: "Internship IT Staff",
    description:
      "Developed a prototype assessment system for Indonesia's defense industry evaluation. Assisted daily IT administration and internal systems.",
    technologies: ["Software Developer", "Administration Staff"],
    status: "Completed",
  },
  {
    year: "2022 - 2024",
    company: "Universitas Ahmad Dahlan",
    role: "Laboratory Teaching Assistant",
    description:
      "Assisting students with practical assignments in the programming laboratory, and helping improve the quality of learning for students.",
    technologies: ["Java", "Python", "Data Structures", "Object-Oriented Programming"],
    status: "Completed",
  },
  {
    year: "2023",
    company: "Bangkit Academy",
    role: "Mobile Development Cohort",
    description:
      "Intensive Google-backed program focusing on Android development with Kotlin, machine learning foundations, and soft skills for tech careers.",
    technologies: ["Android Developer"],
    status: "Completed",
  },
];
