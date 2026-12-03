// Token animasi bersama: satu sumber kebenaran untuk easing & timing.
export const EASE_SOFT = [0.22, 1, 0.36, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_SOFT },
  },
};

export const staggerParent = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.04 },
  },
};

// Dipakai di whileInView
export const viewportOnce = { once: true, amount: 0.25 };
export const viewportSoft = { once: true, amount: 0.12 };
