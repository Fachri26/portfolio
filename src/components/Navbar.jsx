import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { EASE_SOFT } from "../lib/motion";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "featured", label: "Featured" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const rail = [{ id: "home", label: "Home" }, ...links];

function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  // Kaca menebal setelah halaman digulir sedikit: di posisi paling atas navbar
  // menyatu dengan hero, lalu mengunci diri saat konten lewat di baliknya.
  const tintRaw = useTransform(scrollY, [0, 90], [0, 1]);
  const tint = useSpring(tintRaw, { stiffness: 160, damping: 30 });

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
        <div className="relative z-10 overflow-hidden rounded-2xl border border-white/10 bg-bg/35 shadow-[0_18px_45px_-30px_rgba(0,0,0,0.95)] backdrop-blur-xl backdrop-saturate-150 sm:rounded-full">
          {/* Lapisan tint yang menebal mengikuti scroll */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: tint }}
            className="pointer-events-none absolute inset-0 bg-panel/85"
          />

          {/* Garis cahaya di tepi atas kaca */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />

          <div className="relative z-10 flex items-center justify-between gap-2 px-3 py-2.5 sm:px-4">
            <a
              href="#home"
              className="nav-logo shrink-0 rounded-lg px-1 font-mono text-base font-semibold text-ink"
            >
              fachri
              <span className="logo-caret text-accent">_</span>
            </a>

            <span aria-hidden="true" className="hidden h-4 w-px bg-white/10 md:block" />

            <ul className="hidden items-center gap-1 md:flex">
              {links.map((link) => (
                <li key={link.id} className="relative">
                  <a
                    href={`#${link.id}`}
                    aria-current={active === link.id ? "location" : undefined}
                    className={`relative z-10 block rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                      active === link.id
                        ? "text-white"
                        : "text-mute hover:bg-white/5 hover:text-ink"
                    }`}
                  >
                    {link.label}
                  </a>
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-accent-strong shadow-[0_8px_22px_-10px_rgba(47,91,255,0.95)] ring-1 ring-inset ring-white/20"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close navigation" : "Open navigation"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-ink transition-colors hover:border-accent/50 hover:bg-white/[0.08] md:hidden"
            >
              {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
            </button>
          </div>

          <motion.div
            aria-hidden="true"
            style={{ scaleX: progress }}
            className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-accent via-glow to-signal"
          />
        </div>

        {/* Panel menu mobile */}
        <AnimatePresence>
          {open && (
            <>
              <motion.button
                type="button"
                tabIndex={-1}
                aria-label="Close navigation"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 -z-10 cursor-default bg-bg/50 backdrop-blur-sm md:hidden"
              />

              <motion.div
                id="mobile-menu"
                initial={reduceMotion ? false : { opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.24, ease: EASE_SOFT }}
                className="relative mt-2 overflow-hidden rounded-2xl border border-white/10 bg-panel/80 p-2 shadow-[0_28px_60px_-32px_rgba(0,0,0,0.95)] backdrop-blur-xl backdrop-saturate-150 md:hidden"
              >
                <ul className="divide-y divide-white/5">
                  {links.map((link, index) => (
                    <motion.li
                      key={link.id}
                      initial={reduceMotion ? false : { opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.03 * index, duration: 0.24, ease: EASE_SOFT }}
                    >
                      <a
                        href={`#${link.id}`}
                        onClick={() => setOpen(false)}
                        aria-current={active === link.id ? "location" : undefined}
                        className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors ${
                          active === link.id
                            ? "bg-accent-strong/15 text-white"
                            : "text-mute hover:bg-white/5 hover:text-ink"
                        }`}
                      >
                        <span>{link.label}</span>
                        {active === link.id && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-accent"
                          />
                        )}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </nav>

      {/* Rail penanda section, hanya tampil di layar lebar */}
      <div className="pointer-events-none fixed right-1 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-1 xl:flex">
        {rail.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-label={item.label}
            aria-current={active === item.id ? "location" : undefined}
            className="pointer-events-auto flex h-6 w-6 items-center justify-center"
          >
            <span
              className={`w-1 rounded-full transition-all duration-300 ${
                active === item.id
                  ? "h-5 bg-accent shadow-[0_0_10px_rgba(85,132,255,0.9)]"
                  : "h-1.5 bg-edge-strong hover:h-3 hover:bg-glow"
              }`}
            />
          </a>
        ))}
      </div>
    </header>
  );
}

export default Navbar;
