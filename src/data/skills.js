// Disusun ulang agar sesuai dengan bukti repo: Python/Flask/FastAPI, Laravel,
// dan Kubernetes memang dipakai. Yang belum ada buktinya dipindah ke "exploring".
export const skillGroups = [
  {
    label: "Backend",
    hint: "APIs and services",
    tone: "text-teal",
    items: [
      { name: "Node.js", iconId: "nodejs" },
      { name: "Express", iconId: "express" },
      { name: "Laravel", iconId: "laravel" },
      { name: "Python", iconId: "python" },
      { name: "Flask", iconId: "flask" },
      { name: "FastAPI", iconId: "fastapi" },
    ],
  },
  {
    label: "Data",
    hint: "Storage and modelling",
    tone: "text-violet",
    items: [
      { name: "MySQL", iconId: "mysql" },
      { name: "PostgreSQL", iconId: "postgres" },
      { name: "MongoDB", iconId: "mongodb" },
      { name: "Database design", iconId: "dbdesign" },
    ],
  },
  {
    label: "Infrastructure",
    hint: "Deploy and run",
    tone: "text-signal",
    items: [
      { name: "Docker", iconId: "docker" },
      { name: "Kubernetes", iconId: "kubernetes" },
      { name: "RabbitMQ", iconId: "rabbitmq" },
      { name: "Git", iconId: "git" },
      { name: "GitHub", iconId: "github" },
    ],
  },
];

export const exploring = [
  { name: "React", iconId: "react" },
  { name: "Kotlin / Android", iconId: "kotlin" },
  { name: "Machine Learning", iconId: "ml" },
];
