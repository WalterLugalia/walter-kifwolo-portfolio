import { techStrip } from "@/data/profile";

export function TechStrip() {
  return (
    <div className="border-y border-line">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 sm:grid-cols-4">
        {techStrip.map((t) => (
          <li key={t} className="flex items-center justify-center gap-2 px-3 py-6 text-center font-mono text-xs uppercase tracking-[0.12em] sm:gap-3 sm:text-sm sm:tracking-[0.2em]">
            <span className="text-lime" aria-hidden>✳</span>{t}
          </li>
        ))}
      </ul>
    </div>
  );
}
