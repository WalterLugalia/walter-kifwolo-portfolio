import { navigation } from "@/data/profile";

// Temporary anchors so navigation works. Replaced section by section in later milestones.
export function Upcoming() {
  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      {navigation.map(({ id, label }, i) => (
        <section key={id} id={id} className="border-b border-line py-20">
          <p className="font-mono text-xs text-lime">0{i + 1}</p>
          <h2 className="mt-2 text-3xl font-bold">{label}</h2>
          <p className="mt-2 text-muted">Coming in the next milestone.</p>
        </section>
      ))}
    </div>
  );
}
