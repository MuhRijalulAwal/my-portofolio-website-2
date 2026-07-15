// ─── Tipe Status Project ───────────────────────────────────────────────────────

export type ProjectStatus = "done" | "active" | "paused" | "planned";

// ─── Konfigurasi Tampilan Status ───────────────────────────────────────────────

export const statusConfig = {
  done: { label: "Completed", color: "#22c55e" },
  active: { label: "In Progress", color: "#3d5cff" },
  paused: { label: "On Hold", color: "#f59e0b" },
  planned: { label: "Planned", color: "#8b8b98" },
} as const;

// ─── Data Project ──────────────────────────────────────────────────────────────

export const projects = [
  {
    index: "01",
    title: "Garuda Indhan\nPrototype Assesment System",
    tags: ["PHP", "MySQL"],
    desc: "Prototype assesment Industri Pertahanan for Kementerian Pertahanan",
    image: "/images/project_garudaindhan.png",
    progress: 100,
    status: "done" as ProjectStatus,
  },
  {
    index: "02",
    title: "SmartRO9\nMonitoring Pipeline",
    tags: ["Laravel", "MySQL", "Redis"],
    desc: "System CRM based website with Laravel and Redis.",
    image: "/images/project_smartro9.png",
    progress: 100,
    status: "done" as ProjectStatus,
  },
  {
    index: "03",
    title: "Bank KPI\nMonitoring KPI Branch",
    tags: ["Python", "Streamlit"],
    desc: "Full KPI evaluation platform for BSI Regional XI Kalimantan — weighted scoring, dynamic targets, and multi-branch reporting.",
    image: "/images/project_skemro9.png",
    progress: 100,
    status: "done" as ProjectStatus,
  },
  {
    index: "04",
    title: "SOG BSI Area Banjarmasin\nMonitoring SOG",
    tags: ["Google Spreadsheet"],
    desc: "Monitoring SOG BSI Area Banjarmasin with Spreadsheet.",
    image: "/images/project_sog.png",
    progress: 100,
    status: "done" as ProjectStatus,
  },
  {
    index: "05",
    title: "Tech Viveri\nBrand Identity",
    tags: ["Next JS", "React"],
    desc: "Landing page company profile",
    image: "/images/project_techviveri.png",
    progress: 30,
    status: "active" as ProjectStatus,
  },
  {
    index: "06",
    title: "Muhammad Rijalul Awal\nWebsite Profile",
    tags: ["Next JS", "React"],
    desc: "Landing page profile",
    image: "/images/project_website_profile.png",
    progress: 100,
    status: "done" as ProjectStatus,
  },
  {
    index: "07",
    title: "JogjaMlaku\nUI Design Website",
    tags: ["Figma"],
    desc: "UI Design Website for JogjaMlaku, a tourism website for Jogjakarta.",
    image: "/images/project_jogjamlaku.png",
    progress: 100,
    status: "done" as ProjectStatus,
  },
];
