import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

// Dua sumber cahaya besar yang bergerak sangat lambat saat halaman di-scroll.
// Hanya dua elemen, cukup untuk memberi kedalaman tanpa membuat ramai.
function Backdrop() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const topY = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const bottomY = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        style={reduceMotion ? undefined : { y: topY }}
        className="absolute -right-48 -top-48 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(85,132,255,0.16),transparent_65%)]"
      />
      <motion.div
        style={reduceMotion ? undefined : { y: bottomY }}
        className="absolute -left-56 top-1/2 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(255,138,91,0.07),transparent_65%)]"
      />
    </div>
  );
}

export default Backdrop;
