import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { skillGroups, exploring } from "../data/skills";
import { fadeUp, staggerParent, viewportSoft } from "../lib/motion";
import {
  SiNodedotjs, SiExpress, SiLaravel, SiPython, SiFlask, SiFastapi,
  SiMysql, SiPostgresql, SiMongodb, SiDocker, SiKubernetes,
  SiGit, SiGithub, SiReact, SiKotlin, SiScikitlearn, SiRabbitmq,
} from "react-icons/si";
import { FiDatabase, FiServer } from "react-icons/fi";

const icons = {
  nodejs: SiNodedotjs,
  express: SiExpress,
  laravel: SiLaravel,
  python: SiPython,
  flask: SiFlask,
  fastapi: SiFastapi,
  mysql: SiMysql,
  postgres: SiPostgresql,
  mongodb: SiMongodb,
  dbdesign: FiDatabase,
  docker: SiDocker,
  kubernetes: SiKubernetes,
  git: SiGit,
  github: SiGithub,
  react: SiReact,
  kotlin: SiKotlin,
  ml: SiScikitlearn,
  rabbitmq: SiRabbitmq,
};

function SkillIcon({ iconId, className }) {
  const Icon = icons[iconId] || FiServer;
  return <Icon aria-hidden="true" className={className} />;
}

function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(47,211,192,0.10),transparent_70%)]"
      />
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-16">
          <SectionHeader
            index="02"
            label="Skills"
            title="What I build with."
            description="Grouped by where it sits in the system."
            tone="text-teal"
            className="lg:sticky lg:top-28 lg:self-start"
          />

          <Reveal>
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={viewportSoft}
              variants={staggerParent}
              className="divide-y divide-edge/70 border-t border-edge/70"
            >
              {skillGroups.map((group) => (
                <motion.div
                  key={group.label}
                  variants={fadeUp}
                  className="grid gap-4 py-7 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] sm:gap-8"
                >
                  <div>
                    <h3 className="flex items-center gap-2 text-sm font-medium text-ink">
                      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full bg-current ${group.tone}`} />
                      {group.label}
                    </h3>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                      {group.hint}
                    </p>
                  </div>

                  <ul className="flex flex-wrap gap-x-6 gap-y-3">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="group/item inline-flex items-center gap-2.5 text-sm text-mute transition-colors hover:text-ink"
                      >
                        <SkillIcon
                          iconId={item.iconId}
                          className={`text-base opacity-70 transition-all duration-300 group-hover/item:scale-110 group-hover/item:opacity-100 ${group.tone}`}
                        />
                        {item.name}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>

            <div className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                Also exploring
              </span>
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-1">
                {exploring.map((item) => (
                  <li
                    key={item.name}
                    className="inline-flex items-center gap-1.5 text-sm text-faint"
                  >
                    <SkillIcon iconId={item.iconId} className="text-xs" />
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Skills;
