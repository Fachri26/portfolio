// Proyek unggulan: platform Smart City kelompok 5. Repositori publik tersedia
// sebagai fork di akun sendiri, dan README repo mencantumkan peran tiap anggota.
export const featured = {
  slug: "smartcity",
  kicker: "nocturnal-poison-platform",
  title: "Smart City Integrated Platform",
  summary:
    "The platform ingests air quality readings from IoT sensors and serves citizen health data through five Dockerized services. I worked on the Laravel backend.",
  role: "Backend Developer (PHP/Laravel)",
  schemaNote: "database schema",
  teamNote: "Group of five, Semester VI",
  repo: "https://github.com/Fachri26/Nocturnal-poison-platform-kelompok5",
  image: "/projects/smartcity.jpg",
  stack: [
    "Laravel",
    "PHP",
    "Express gateway",
    "Python ML",
    "MySQL",
    "RabbitMQ",
    "Docker",
    "Kubernetes",
  ],
  steps: [
    { t: "IoT simulator", d: "Wokwi sensors publish air quality readings into the platform." },
    {
      t: "Gateway and OAuth",
      d: "An Express gateway and an OAuth server check each request before it reaches a service.",
    },
    {
      t: "Laravel services",
      d: "php-citizen and php-environment hold the citizen and environment data.",
    },
    {
      t: "Deployment",
      d: "Docker Compose for local runs, Kubernetes manifests for the VPS demo.",
    },
  ],
};

// Delapan repo milik sendiri yang paling menunjukkan cara kerja.
// Deskripsi diturunkan dari README dan bahasa tiap repo.
export const projects = [
  {
    title: "Order System Microservices",
    repo: "TugasPertemuan9SE",
    url: "https://github.com/Fachri26/TugasPertemuan9SE",
    language: "JavaScript",
    description:
      "An API gateway, auth service, order service, and a RabbitMQ consumer share the order workload.",
    tech: ["Node.js", "RabbitMQ", "Microservices"],
    pushed: "2026-05-10",
  },
  {
    title: "Product and User Services",
    repo: "TugasPertemuan12SE",
    url: "https://github.com/Fachri26/TugasPertemuan12SE",
    language: "JavaScript",
    description:
      "A gateway routes requests to product and user services. Docker Compose starts both, plus MySQL.",
    tech: ["Node.js", "Docker", "MySQL"],
    pushed: "2026-05-25",
  },
  {
    title: "Database and API Integration",
    repo: "ProjectSBD",
    url: "https://github.com/Fachri26/ProjectSBD",
    language: "Python",
    description:
      "A Flask API that reads from MySQL for the relational tables and from MongoDB for the rest.",
    tech: ["Python", "Flask", "MySQL", "MongoDB"],
    pushed: "2025-06-17",
  },
  {
    title: "Flask and FastAPI Service",
    repo: "TugasPertemuan11SE",
    url: "https://github.com/Fachri26/TugasPertemuan11SE",
    language: "Python",
    description:
      "I wrote the same small service twice, in Flask and in FastAPI, so the two could be compared.",
    tech: ["Python", "Flask", "FastAPI"],
    pushed: "2026-05-18",
  },
  {
    title: "Laravel Web Application",
    repo: "uts-pplos-b-2410511096",
    url: "https://github.com/Fachri26/uts-pplos-b-2410511096",
    language: "PHP",
    description:
      "I built the app in Laravel with Blade templates for a mid-semester Software Engineering assignment.",
    tech: ["PHP", "Laravel", "Blade"],
    pushed: "2026-05-02",
  },
  {
    title: "Kubernetes Deployment",
    repo: "kubernetes_P13",
    url: "https://github.com/Fachri26/kubernetes_P13",
    language: "JavaScript",
    description:
      "I packaged a JavaScript service as a Docker image and deployed it to a Kubernetes cluster.",
    tech: ["Kubernetes", "JavaScript", "Docker"],
    pushed: "2026-06-04",
  },
  {
    title: "Personal Finance Android App",
    repo: "AplikasiKeuanganAndro",
    url: "https://github.com/Fachri26/AplikasiKeuanganAndro",
    language: "Kotlin",
    description:
      "A Kotlin app that tracks personal spending, written as the final project for an Android course.",
    tech: ["Kotlin", "Android"],
    pushed: "2025-05-29",
  },
  {
    title: "ML Algorithm Comparison",
    repo: "final_project_machine_learning",
    url: "https://github.com/Fachri26/final_project_machine_learning",
    language: "Jupyter Notebook",
    description: "I compared SVM, Decision Tree, and Random Forest on the same dataset.",
    tech: ["Python", "scikit-learn", "Jupyter"],
    pushed: "2026-11-26",
  },
];

// Sisanya tetap ditautkan supaya tidak ada repo yang "hilang" dari halaman.
export const otherRepos = [
  {
    name: "Object-oriented programming project",
    repo: "uts-pbo-2410511096",
    url: "https://github.com/Fachri26/uts-pbo-2410511096",
    language: "Java",
  },
  {
    name: "Console shopping system",
    repo: "ProjectUAS",
    url: "https://github.com/Fachri26/ProjectUAS",
    language: "C++",
  },
];
