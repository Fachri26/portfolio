import { useEffect, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { FiArrowDown, FiFileText, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "../data/contacts";
import { EASE_SOFT } from "../lib/motion";

const words = ["REST APIs", "microservices", "database schemas"];

function Typewriter() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    const word = words[index];
    const complete = !deleting && text === word;
    const empty = deleting && text === "";
    const timer = setTimeout(
      () => {
        if (complete) return setDeleting(true);
        if (empty) {
          setDeleting(false);
          return setIndex((index + 1) % words.length);
        }
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      },
      complete ? 1600 : deleting ? 35 : 70
    );
    return () => clearTimeout(timer);
  }, [text, deleting, index, reduceMotion]);

  if (reduceMotion) {
    return <span className="font-mono text-accent">{words[0]}</span>;
  }

  return (
    <span className="font-mono text-accent">
      {text}
      <span className="cursor" aria-hidden="true">
        |
      </span>
    </span>
  );
}

function Portrait() {
  const reduceMotion = useReducedMotion();
  const rx = useSpring(0, { stiffness: 140, damping: 20 });
  const ry = useSpring(0, { stiffness: 140, damping: 20 });
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, [0, 700], [0, -36]);

  const onMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    ry.set((px / rect.width - 0.5) * 8);
    rx.set(-(py / rect.height - 0.5) * 8);
  };

  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      style={reduceMotion ? undefined : { y: drift }}
      className="relative mx-auto w-full max-w-[19rem] sm:max-w-[21rem] lg:max-w-[23rem]"
    >
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_15%,rgba(85,132,255,0.24),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-8 -left-8 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.24),transparent_70%)]"
      />

      <motion.div
        onMouseMove={reduceMotion ? undefined : onMove}
        onMouseLeave={reduceMotion ? undefined : onLeave}
        style={reduceMotion ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
        className="relative overflow-hidden rounded-[1.75rem] border border-edge-strong/70 bg-panel shadow-[0_40px_90px_-50px_rgba(0,0,0,0.95)]"
      >
        <img
          src="/profile.jpg"
          alt="Portrait of Muhammad Fachri Wiryansyah"
          width={1200}
          height={1600}
          fetchPriority="high"
          decoding="async"
          className="aspect-[3/4] w-full object-cover object-[50%_22%] [filter:saturate(0.55)_contrast(1.05)_brightness(0.94)]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-bg via-bg/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/10"
        />

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-teal">
              {profile.education.program} {profile.education.since}
            </p>
            <p className="mt-1 text-sm font-medium text-ink">{profile.education.school}</p>
          </div>
          <span
            aria-hidden="true"
            className="mb-1 h-2 w-2 shrink-0 rounded-full bg-signal shadow-[0_0_12px_rgba(255,138,91,0.8)]"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

// Fade-up bertahap saat hero pertama kali tampil. Setiap anak bergerak naik
// 24px lalu memudar masuk, dengan jeda 0,09 detik antar elemen.
const heroParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.02 } },
};

const heroItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_SOFT } },
};

function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-svh items-center overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-16">
        <motion.div
          initial={reduceMotion ? "show" : "hidden"}
          animate="show"
          variants={heroParent}
        >
          <motion.div
            variants={heroItem}
            className="inline-flex items-center gap-2 rounded-full border border-edge/80 bg-panel/70 px-3 py-1 text-xs text-mute"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to internships &amp; junior roles
          </motion.div>

          <motion.h1
            variants={heroItem}
            className="mt-6 font-display text-[2.1rem] font-semibold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            variants={heroItem}
            className="mt-5 text-lg leading-snug text-mute sm:text-xl"
          >
            <span className="text-ink">{profile.role}</span>, building <Typewriter />
          </motion.p>

          <motion.p
            variants={heroItem}
            className="mt-5 max-w-lg text-[15px] leading-relaxed text-mute"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            variants={heroItem}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-accent-strong px-5 py-2.5 text-sm font-semibold text-white shadow-[0_14px_30px_-16px_rgba(47,91,255,0.95)] transition-colors hover:bg-accent-deep"
            >
              View projects
              <FiArrowDown aria-hidden="true" />
            </a>

            {profile.resume && (
              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-edge bg-panel px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-glow/60"
              >
                <FiFileText aria-hidden="true" /> View CV
              </a>
            )}

            <div className="ml-1 flex items-center gap-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="rounded-lg p-2 text-lg text-mute transition-colors hover:text-glow"
              >
                <FiGithub aria-hidden="true" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-lg p-2 text-lg text-mute transition-colors hover:text-glow"
              >
                <FiLinkedin aria-hidden="true" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="rounded-lg p-2 text-lg text-mute transition-colors hover:text-glow"
              >
                <FiMail aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.45, ease: EASE_SOFT }}
        >
          <Portrait />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;


