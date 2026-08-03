// ─── Certificates & Credentials ───────────────────────────────────────────────

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  credential?: string;
}

export const certificates: CertificateItem[] = [
  {
    id: "bangkit-2023",
    title: "Mobile Development Cohort",
    issuer: "Bangkit Academy — Google, GoTo, Traveloka",
    date: "Jan 2024",
    image: "/images/certificates/bangkit_mobiledevelopment.jpg",
  },
  {
    id: "bsi-internship",
    title: "Certificate of Internship — Data Analyst",
    issuer: "PT Bank Syariah Indonesia (BSI)",
    date: "Jan 2026",
    image: "/images/certificates/bsi_dataanalyst.jpg",
  },
  {
    id: "bnsp-mobile",
    title: "Sertifikat Kompetensi — Junior Mobile Programmer",
    issuer: "BNSP / LSP Teknologi Digital",
    date: "26 Mar 2024",
    image: "/images/certificates/bnsp_juniormobileprogrammer.jpg",
  },
  {
    id: "bnsp-web",
    title: "Sertifikat Kompetensi — Junior Web Developer",
    issuer: "BNSP / LSP Teknologi Digital",
    date: "02 Jul 2024",
    image: "/images/certificates/bnsp_juniorwebdeveloper.jpg",
  },
  {
    id: "vsga-mobile",
    title: "Sertifikat Pelatihan — Junior Mobile Programmer",
    issuer: "VSGA Digital Talent Scholarship — Kominfo",
    date: "6 Mar 2024",
    image: "/images/certificates/vsga_juniormobileprogrammer.jpg",
  },
  {
    id: "vsga-web",
    title: "Sertifikat Pelatihan — Junior Web Developer",
    issuer: "VSGA Digital Talent Scholarship — Kominfo",
    date: "5 Jun 2024",
    image: "/images/certificates/vsga_juniorwebdeveloper.jpg",
  },
  {
    id: "myskill-excel",
    title: "Microsoft Excel Basic Formula",
    issuer: "MySkill Short Class",
    date: "6 May 2025",
    image: "/images/certificates/myskill_excelbasicformula.jpg",
  },
  {
    id: "pkmkc-2024",
    title: "PKM Karsa Cipta — Penerima Pendanaan",
    issuer: "Kemendikbudristek — Ditjen Diktiristek",
    date: "19 Aug 2024",
    image: "/images/certificates/pkmkc.jpg",
  },
];
