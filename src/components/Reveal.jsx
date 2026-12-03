import { motion, useReducedMotion } from "framer-motion";
import { EASE_SOFT, fadeUp, viewportSoft } from "../lib/motion";

// Pembungkus reveal terpusat: semua section memakai timing yang sama.
function Reveal({ children, delay = 0, className = "" }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={viewportSoft}
      variants={{
        hidden: fadeUp.hidden,
        show: { ...fadeUp.show, transition: { ...fadeUp.show.transition, delay, ease: EASE_SOFT } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default Reveal;
