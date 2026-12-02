"use client";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect } from "react";

// Original generative artwork: a twisting ribbon of curves.
const paths = Array.from({ length: 44 }, (_, i) => {
  const t = i / 43;
  const n = (v: number) => v.toFixed(1);
  return `M ${n(40 + t * 520)} 640 C ${n(80 + t * 140)} ${n(360 - t * 260)}, ${n(620 - t * 120)} ${n(560 - t * 420)}, ${n(430 + t * 250)} ${n(300 - t * 120)} S ${n(760 - t * 90)} ${n(40 + t * 220)}, ${n(500 + t * 320)} -40`;
});

export function LineWave() {
  const reduced = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 40, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 40, damping: 18 });

  useEffect(() => {
    if (reduced) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set((e.clientX / window.innerWidth - 0.5) * 36);
      y.set((e.clientY / window.innerHeight - 0.5) * 24);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [reduced, x, y]);

  return (
    <motion.svg aria-hidden style={{ x, y }} viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute -right-24 top-0 h-full w-full text-lime opacity-25 lg:w-3/4 lg:opacity-45">
      {paths.map((d, i) => (
        <motion.path key={i} d={d} fill="none" stroke="currentColor" strokeWidth={0.6} initial={{ opacity: 0 }} animate={{ opacity: 0.25 + (i / paths.length) * 0.6 }} transition={{ delay: i * 0.02, duration: 0.8 }} />
      ))}
    </motion.svg>
  );
}
