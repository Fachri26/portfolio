import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { FiArrowUpRight, FiGithub, FiUsers } from "react-icons/fi";
import SectionHeader from "./SectionHeader";
import SpotlightCard from "./SpotlightCard";
import { featured } from "../data/projects";
import { fadeUp, staggerParent, viewportSoft } from "../lib/motion";

function Step({ step, index, progress }) {
  const start = index / featured.steps.length;
  const opacity = useTransform(progress, [start - 0.05, start + 0.15], [0.4, 1]);
  const dot = useTransform(progress, [start - 0.05, start + 0.1], ["#2f4265", "#4c7dff"]);

  return (
    <motion.li style={{ opacity }} className="relative pl-10 pb-8 last:pb-0">
      <motion.span
        aria-hidden="true"
        style={{ backgroundColor: dot }}
        className="absolute left-0 top-1.5 h-3 w-3 rounded-full ring-4 ring-bg"
      />
      <p className="text-sm font-medium text-ink">{step.t}</p>
      <p className="mt-1 text-sm leading-relaxed text-mute">{step.d}</p>
    </motion.li>
  );
}

function FeaturedProject() {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 75%", "end 55%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });

  return (
    <section id="featured" className="section-alt relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(255,138,91,0.09),transparent_70%)]"
      />
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="03"
          label="Featured"
          title={featured.title}
          description={featured.summary}
          tone="text-signal"
        />

        <p className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-signal/30 bg-signal/10 px-3 py-1 text-[11px] text-signal">
          <span>My role in the team</span>
          <span className="font-mono text-ink">{featured.role}</span>
          <span aria-hidden="true" className="h-3 w-px bg-signal/40" />
          <span>{featured.schemaNote}</span>
        </p>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewportSoft}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-28"
          >
            <SpotlightCard className="overflow-hidden" tilt={2}>
              <div
                aria-hidden="true"
                className="flex items-center justify-between border-b border-edge/80 bg-surface px-4 py-2.5"
              >
                <span className="font-mono text-[11px] text-faint">{featured.kicker}</span>
                <span className="font-mono text-[11px] text-faint">main</span>
              </div>

              <img
                src={featured.image}
                alt={`${featured.title} dashboard`}
                width={2048}
                height={1152}
                loading="lazy"
                decoding="async"
                className="w-full object-cover"
              />
            </SpotlightCard>

            <p className="mt-4 flex flex-wrap items-center gap-2">
              {featured.repo && (
                <a
                  href={featured.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-signal/40 bg-signal/10 px-3 py-1 text-[11px] text-signal transition-colors hover:border-signal/70 hover:text-ink"
                >
                  <FiGithub aria-hidden="true" className="shrink-0 text-[10px]" />
                  View repository
                  <FiArrowUpRight aria-hidden="true" className="text-[10px]" />
                </a>
              )}
              <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-edge bg-panel px-3 py-1 text-[11px] text-mute">
                <FiUsers aria-hidden="true" className="shrink-0 text-[10px]" />
                <span className="min-w-0">{featured.teamNote}</span>
              </span>
            </p>
          </motion.div>

          <div>
            <motion.ul
              initial="hidden"
              whileInView="show"
              viewport={viewportSoft}
              variants={staggerParent}
              className="flex flex-wrap gap-2"
            >
              {featured.stack.map((tech) => (
                <motion.li
                  key={tech}
                  variants={fadeUp}
                  className="rounded-full border border-edge bg-panel px-3 py-1 font-mono text-[11px] text-mute"
                >
                  {tech}
                </motion.li>
              ))}
            </motion.ul>

            <h3 className="mt-10 font-mono text-[11px] uppercase tracking-[0.18em] text-signal">
              How a reading travels through the system
            </h3>

            <div ref={trackRef} className="relative mt-5">
              <div aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-px bg-edge" />
              {!reduceMotion && (
                <motion.div
                  aria-hidden="true"
                  style={{ scaleY: progress }}
                  className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-gradient-to-b from-accent to-glow"
                />
              )}
              <ol>
                {featured.steps.map((step, index) => (
                  <Step key={step.t} step={step} index={index} progress={progress} />
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProject;
