import {
  SiLaravel,
  SiNextdotjs,
  SiReact,
  SiSpringboot,
  SiPhp,
  SiTailwindcss,
  SiMysql,
  SiRedis,
  SiPython,
  SiBootstrap,
  SiCplusplus,
  SiGithub,
  SiRaspberrypi,
} from "react-icons/si";
import type { ElementType } from "react";

// ─── Tipe ─────────────────────────────────────────────────────────────────────

export interface TechItem {
  Icon: ElementType;
  label: string;
  color: string;
}

// ─── Inner Orbit (orbit dalam) ────────────────────────────────────────────────

export const innerSkills: TechItem[] = [
  { Icon: SiRedis,      label: "Redis",       color: "#DC382D" },
  { Icon: SiLaravel,    label: "Laravel",     color: "#FF2D20" },
  { Icon: SiPhp,        label: "PHP",         color: "#8892BE" },
  { Icon: SiSpringboot, label: "Spring Boot", color: "#6DB33F" },
  { Icon: SiMysql,      label: "MySQL",       color: "#E48E00" },
];

// ─── Outer Orbit (orbit luar) ─────────────────────────────────────────────────

export const outerSkills: TechItem[] = [
  { Icon: SiBootstrap,   label: "Bootstrap",   color: "#61DAFB" },
  { Icon: SiReact,       label: "React",       color: "#61DAFB" },
  { Icon: SiNextdotjs,   label: "Next.js",     color: "#FFFFFF" },
  { Icon: SiTailwindcss, label: "Tailwind",    color: "#06B6D4" },
  { Icon: SiPython,      label: "Python",      color: "#FFD43B" },
  { Icon: SiCplusplus,   label: "C++",         color: "#61DAFB" },
  { Icon: SiGithub,      label: "GitHub",      color: "#ffffffff" },
  { Icon: SiRaspberrypi, label: "RaspberryPi", color: "#ff002fff" },
];
