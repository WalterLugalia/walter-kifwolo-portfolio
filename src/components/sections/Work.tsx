"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ProjectPreview } from "@/components/work/ProjectPreview";
import { projects } from "@/data/projects";

export function Work() {
  const [index, setIndex] = useState(0);
  const selected = projects[index];

  return (
    <section id="work" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-lime">02 / Work</p>
      <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Selected <em className="text-lime">projects.</em></h2>

      <div className="mt-12 hidden gap-8 lg:grid lg:grid-cols-12">
        <ul className="self-start lg:sticky lg:top-24 lg:col-span-4">
          {projects.map((p, i) => (
            <li key={p.slug} className="border-t border-line last:border-b">
              <button type="button" aria-pressed={i === index} onClick={() => setIndex(i)} className="relative flex w-full items-baseline gap-5 px-5 py-6 text-left text-muted transition-colors hover:text-ink aria-pressed:text-ink">
                {i === index && <motion.span layoutId="project-mark" className="absolute inset-y-0 left-0 w-0.5 bg-lime" />}
                <span className="font-mono text-xs text-lime">0{i + 1}</span>
                <span className="text-2xl font-bold">{p.name}</span>
                <span className="ml-auto font-mono text-xs">{p.category}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="lg:col-span-8" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div key={selected.slug} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
              <ProjectPreview project={selected} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:hidden">
        {projects.map((p) => (
          <motion.div key={p.slug} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }}>
            <ProjectPreview project={p} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
