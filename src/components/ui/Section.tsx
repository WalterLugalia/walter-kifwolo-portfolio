import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = { id: string; label: string; title: string; accent: string; children: ReactNode };

export function Section({ id, label, title, accent, children }: Props) {
  return (
    <section id={id} className="border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-lime">{label}</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{title} <em className="text-lime">{accent}</em></h2>
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
