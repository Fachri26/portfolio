import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { EASE_SOFT } from "../lib/motion";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "featured", label: "Featured" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  // Menandai section yang sedang berada di tengah layar
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["home", ...links.map((link) => link.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Escape menutup menu mobile
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <nav aria-label="Main navigation" className="relative mx-auto max-w-3xl">
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-edge-strong/70 bg-panel/95 px-3 py-2.5 shadow-[0_20px_45px_-25px_rgba(0,0,0,0.95)] ring-1 ring-inset ring-white/5 backdrop-blur-xl sm:rounded-full sm:px-4">
          <a href="#home" className="shrink-0 px-1 font-mono text-base font-semibold text-ink">
            fachri<span className="text-accent">_</span>
          </a>

          {/* Navigasi desktop */}
          <ul className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <li key={link.id} className="relative">
                <a
                  href={`#${link.id}`}
                  aria-current={active === link.id ? "location" : undefined}
                  className={`relative z-10 block rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    active === link.id ? "text-white" : "text-mute hover:text-ink"
                  }`}
                >
                  {link.label}
                </a>
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-accent-strong shadow-[0_8px_20px_-10px_rgba(47,91,255,0.9)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </li>
            ))}
          </ul>

          {/* Tombol menu mobile */}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation" : "Open navigation"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-edge-strong/70 bg-panel-2 text-ink transition-colors hover:border-accent/60 md:hidden"
          >
            {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>

        {/* Indikator progres scroll */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="pointer-events-none absolute -bottom-px left-5 right-5 h-px origin-left bg-gradient-to-r from-accent via-glow to-transparent"
        />

        {/* Panel menu mobile */}
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={reduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: EASE_SOFT }}
              className="mt-2 overflow-hidden rounded-2xl border border-edge/80 bg-panel/95 p-2 backdrop-blur-xl md:hidden"
            >
              <ul>
                {links.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === link.id ? "location" : undefined}
                      className={`block rounded-xl px-3 py-2.5 text-sm transition-colors ${
                        active === link.id
                          ? "bg-accent/10 text-accent"
                          : "text-mute hover:bg-panel-2 hover:text-ink"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Rail penanda section, hanya tampil di layar lebar */}
      <div
        aria-hidden="true"
        className="fixed right-6 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
      >
        {["home", ...links.map((link) => link.id)].map((id) => (
          <span
            key={id}
            className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
              active === id ? "h-5 bg-accent" : "bg-edge-strong"
            }`}
          />
        ))}
      </div>
    </header>
  );
}

export default Navbar;
