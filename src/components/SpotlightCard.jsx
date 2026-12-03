import { useRef } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";

// Kartu panel dengan garis highlight di atas. Saat kursor masuk, kartu terangkat
// sedikit dan bordernya menyala. Tilt halus tetap ada untuk perangkat bermouse,
// dan semuanya mati saat reduced-motion aktif.
function SpotlightCard({ children, className = "", tilt = 3 }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const rx = useSpring(0, { stiffness: 150, damping: 20 });
  const ry = useSpring(0, { stiffness: 150, damping: 20 });

  const onMove = (event) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    ry.set((x / rect.width - 0.5) * tilt * 2);
    rx.set(-(y / rect.height - 0.5) * tilt * 2);
  };

  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={reduceMotion ? undefined : onMove}
      onMouseLeave={reduceMotion ? undefined : onLeave}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      style={reduceMotion ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className={`group relative rounded-2xl border border-edge/80 bg-panel shadow-[0_24px_60px_-40px_rgba(0,0,0,0.95)] transition-colors duration-300 hover:border-edge-strong hover:bg-panel-2/80 ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-edge-strong to-transparent transition-colors duration-300 group-hover:via-accent/70"
      />

      <div className="relative h-full">{children}</div>
    </motion.div>
  );
}

export default SpotlightCard;
