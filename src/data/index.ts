// ─── Re-export semua data dari satu pintu ─────────────────────────────────────
// Gunakan: import { personal, projects, ... } from "@/data"

export { personal }            from "./personal";
export { services }            from "./services";
export { experiences, stats, experienceTimeline } from "./experiences";
export type { ExperienceItem, ExperienceStatus } from "./experiences";
export { projects, statusConfig } from "./projects";
export type { ProjectStatus }  from "./projects";
export { innerSkills, outerSkills } from "./skills";
export type { TechItem }       from "./skills";
export { certificates }        from "./certificates";
export type { CertificateItem } from "./certificates";
