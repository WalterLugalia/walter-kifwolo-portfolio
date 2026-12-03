import Image from "next/image";
import { ArrowUpRight, ImageIcon } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectPreview({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-line bg-surface">
      <div className="border-b border-line bg-base/60 p-4 sm:p-8">
        {project.cover ? (
          <Image src={project.cover.src} alt={project.cover.alt} width={project.cover.width} height={project.cover.height} sizes="(min-width: 1024px) 800px, 100vw" className="h-auto w-full rounded-2xl" />
        ) : project.screens.length ? (
          <ul className="flex items-center justify-center gap-3 sm:gap-6">
            {project.screens.map((s, i) => (
              <li key={s.src} className={`relative aspect-[9/19] w-1/3 max-w-44 overflow-hidden rounded-2xl border border-line bg-black ${i === 1 ? "" : "sm:translate-y-3"}`}>
                <Image src={s.src} alt={s.alt} fill sizes="(min-width: 640px) 176px, 30vw" className="object-contain" />
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex h-64 flex-col items-center justify-center gap-3 font-mono text-xs text-muted">
            <ImageIcon className="text-lime" aria-hidden /> {project.name} screenshots coming soon
          </div>
        )}
        {project.screensNote && <p className="mt-6 text-center font-mono text-xs uppercase tracking-[0.2em] text-muted">{project.screensNote}</p>}
      </div>
      <div className="p-6 sm:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-lime">{project.category} / {project.kind}</p>
        <h3 className="mt-3 text-3xl font-extrabold tracking-tight">{project.name}</h3>
        <p className="mt-3 leading-relaxed text-muted">{project.summary}</p>
        <ul className="mt-5 space-y-2">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-sm"><span className="text-lime" aria-hidden>✳</span>{h}</li>
          ))}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {project.stack.map((t) => (
            <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">{t}</li>
          ))}
        </ul>
        {project.link && (
          <a href={project.link.href} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 font-bold text-lime hover:underline">
            {project.link.label} <ArrowUpRight size={18} aria-hidden />
          </a>
        )}
      </div>
    </article>
  );
}
