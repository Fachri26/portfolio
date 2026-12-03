import { motion, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiMapPin } from "react-icons/fi";
import SectionHeader from "./SectionHeader";
import SpotlightCard from "./SpotlightCard";
import { profile, socialLinks } from "../data/contacts";
import { fadeUp, staggerParent, viewportSoft } from "../lib/motion";

const iconMap = {
  mail: FiMail,
  github: FiGithub,
  linkedin: FiLinkedin,
};

function Contact() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="contact" className="section-alt relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(47,211,192,0.10),transparent_70%)]"
      />
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="05"
          label="Contact"
          title="Get in touch."
          description="I'm applying for an internship or junior role with mostly backend work."
          tone="text-accent"
        />

        <div className="mt-12">
          <SpotlightCard className="overflow-hidden" tilt={1.5}>
            <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
              <div className="border-b border-edge/70 p-7 sm:p-9 md:border-b-0 md:border-r">
                <p className="text-sm leading-relaxed text-mute">
                  Email is the fastest way to reach me. I can walk you through any repository on
                  this page, including the parts I did not write.
                </p>

                <a
                  href={`mailto:${profile.email}`}
                  className="mt-6 inline-flex max-w-full items-center gap-2 rounded-xl bg-accent-strong px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_14px_30px_-16px_rgba(47,91,255,0.95)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-deep hover:shadow-[0_20px_34px_-16px_rgba(47,91,255,1)] sm:px-5 sm:text-sm"
                >
                  <span className="min-w-0 break-all">{profile.email}</span>
                  <FiArrowUpRight aria-hidden="true" className="shrink-0" />
                </a>

                <p className="mt-6 flex items-center gap-2 text-xs text-faint">
                  <FiMapPin aria-hidden="true" />
                  {profile.location}
                </p>
              </div>

              <motion.ul
                initial="hidden"
                whileInView="show"
                viewport={viewportSoft}
                variants={staggerParent}
                className="divide-y divide-edge/70"
              >
                {socialLinks.map((link) => {
                  const Icon = iconMap[link.icon] || FiMail;
                  return (
                    <motion.li key={link.label} variants={fadeUp}>
                      <motion.a
                        href={link.href}
                        target={link.icon === "mail" ? undefined : "_blank"}
                        rel={link.icon === "mail" ? undefined : "noreferrer"}
                        whileHover={reduceMotion ? undefined : { x: 3 }}
                        transition={{ type: "spring", stiffness: 400, damping: 26 }}
                        className="group flex items-center gap-3 px-6 py-5 transition-colors hover:bg-panel-2"
                      >
                        <Icon aria-hidden="true" className="text-base text-faint transition-colors group-hover:text-accent" />
                        <span className="min-w-0">
                          <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                            {link.label}
                          </span>
                          <span className="mt-0.5 block truncate text-sm text-ink">
                            {link.value}
                          </span>
                        </span>
                        <FiArrowUpRight
                          aria-hidden="true"
                          className="ml-auto shrink-0 text-mute transition-colors group-hover:text-accent"
                        />
                      </motion.a>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}

export default Contact;
