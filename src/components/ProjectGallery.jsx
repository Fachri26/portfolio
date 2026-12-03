import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import SectionHeader from "./SectionHeader";
import SpotlightCard from "./SpotlightCard";
import { projects, otherRepos } from "../data/projects";
import { fadeUp, staggerParent, viewportSoft } from "../lib/motion";

// Warna titik per bahasa, memakai identitas resmi tiap bahasa.
const languageColors = {
  JavaScript: "#f1e05a",
  Python: "#4584b6",
  PHP: "#8892bf",
  Kotlin: "#a97bff",
  "Jupyter Notebook": "#da5b0b",
};

function ProjectCard({ project }) {
  const dot = languageColors[project.language] || "#94a6c4";

  return (
    <SpotlightCard className="flex h-full flex-col p-5 hover:border-violet/50 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <span className="flex min-w-0 items-center gap-2 font-mono text-[11px] text-faint transition-colors group-hover:text-violet">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-150"
            style={{ backgroundColor: dot }}
          />
          <span className="truncate">{project.repo}</span>
        </span>

        <a
          href={project.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.title} on GitHub`}
          className="-mr-1 -mt-1 shrink-0 rounded-lg p-1.5 text-lg text-mute transition-all duration-300 hover:-translate-y-0.5 hover:text-violet group-hover:-translate-y-0.5 group-hover:text-violet"
        >
          <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>

      <h3 className="mt-4 text-base font-medium text-ink transition-colors duration-300 group-hover:text-white sm:text-lg">
        {project.title}
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-mute">{project.description}</p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <li
            key={tech}
            className="rounded-md border border-edge/80 px-2 py-0.5 font-mono text-[10px] text-faint"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-edge/60 pt-4 font-mono text-[10px] text-faint">
        <span>{project.language}</span>
        <span>updated {project.pushed}</span>
      </div>
    </SpotlightCard>
  );
}

function ProjectGallery() {
  return (
    <section id="projects" className="relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.10),transparent_70%)]"
      />
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="04"
          label="Projects"
          title="Selected work"
          description="Eight repositories: service APIs, a Laravel app, one Android app, one ML comparison."
          tone="text-violet"
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportSoft}
          variants={staggerParent}
          className="mt-12 grid gap-5 sm:grid-cols-2 sm:gap-6"
        >
          {projects.map((project) => (
            <motion.div key={project.repo} variants={fadeUp} className="h-full">
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>

        <h3 className="mt-14 font-mono text-[11px] uppercase tracking-[0.18em] text-violet">
          Also on GitHub
        </h3>

        <ul className="mt-5 divide-y divide-edge/70 border-y border-edge/70">
          {otherRepos.map((item) => (
            <li key={item.repo}>
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-wrap items-baseline gap-x-3 gap-y-1 py-3.5 transition-colors hover:bg-panel-2/40"
              >
                <span className="text-sm text-ink transition-colors group-hover:text-violet">
                  {item.name}
                </span>
                <span className="font-mono text-[10px] text-faint">{item.repo}</span>
                <span className="ml-auto flex items-center gap-2">
                  <span className="font-mono text-[10px] text-faint">{item.language}</span>
                  <FiArrowUpRight
                    aria-hidden="true"
                    className="text-mute transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-violet"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <a
          href="https://github.com/Fachri26?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-violet transition-colors hover:text-glow"
        >
          All repositories on GitHub
          <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

export default ProjectGallery;
