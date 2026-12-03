// Satu sumber kebenaran untuk identitas, tautan, dan data faktual.
// Komponen membaca semuanya dari file ini.
export const profile = {
  name: "Muhammad Fachri Wiryansyah",
  role: "Backend-focused software engineer",
  summary:
    "Informatics student at UPN Veteran Jakarta. I work on APIs and the database layer behind them.",
  email: "fachriwiryansyah26@gmail.com",
  github: "https://github.com/Fachri26",
  linkedin: "https://linkedin.com/in/muhammad-fachri-wiryansyah",
  location: "Jakarta, Indonesia",
  resume: "/resume_fix.pdf",
  education: {
    school: "UPN Veteran Jakarta",
    program: "Informatics",
    since: 2024,
  },
};

// Angka di bawah ini terverifikasi dari github.com/Fachri26
export const stats = [
  { value: "14", label: "Public repositories" },
  { value: "7", label: "Languages in use" },
  { value: "2024", label: "Informatics since" },
];

export const socialLinks = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: "mail" },
  { label: "GitHub", value: "github.com/Fachri26", href: profile.github, icon: "github" },
  {
    label: "LinkedIn",
    value: "in/muhammad-fachri-wiryansyah",
    href: profile.linkedin,
    icon: "linkedin",
  },
];
