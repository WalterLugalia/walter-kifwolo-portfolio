"use client";
import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { education, experience } from "@/data/experience";
import { profile } from "@/data/profile";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });

  return (
    <Section id="experience" label="05" title="" accent="Experience">
      <div ref={ref} className="relative pl-8 sm:pl-12">
        <span className="absolute inset-y-0 left-0 w-px bg-line" aria-hidden />
        <motion.span style={{ scaleY: scrollYProgress }} className="absolute inset-y-0 left-0 w-px origin-top bg-lime" aria-hidden />
        <ol className="space-y-16">
          {experience.map((job) => (
            <li key={job.company} className="relative">
              <span className="absolute -left-[2.35rem] top-1.5 size-3 rounded-full bg-lime sm:-left-[3.35rem]" aria-hidden />
              <Reveal className="grid gap-5 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted">{job.period}</p>
                  <h3 className="mt-2 text-2xl font-bold">{job.role}</h3>
                  <p className="mt-1 text-lime">{job.company}</p>
                  <p className="mt-1 text-sm text-muted">{job.place}</p>
                </div>
                <ul className="space-y-3 lg:col-span-7">
                  {job.points.map((p) => <li key={p} className="flex gap-3 text-muted"><span className="text-lime" aria-hidden>✳</span>{p}</li>)}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
      <Reveal className="mt-16 rounded-3xl border border-line bg-surface p-7">
        <p className="font-mono text-xs uppercase tracking-[0.15em] text-lime">Education</p>
        <h3 className="mt-3 text-xl font-bold">{education.degree}</h3>
        <p className="mt-1 text-muted">{education.school} · {education.period}</p>
        <p className="mt-8 font-mono text-xs uppercase tracking-[0.15em] text-lime">Languages</p>
        <p className="mt-3">{profile.languages.join(" · ")}</p>
      </Reveal>
    </Section>
  );
}
