import type { Variants } from "framer-motion";

export const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
export const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};
