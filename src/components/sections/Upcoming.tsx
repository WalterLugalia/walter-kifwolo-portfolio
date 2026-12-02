import { navigation } from "@/data/profile";

// Temporary anchors so navigation works. Replaced section by section in later milestones.
export function Upcoming({ ids }: { ids: string[] }) {
  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      {navigation.filter((n) => ids.includes(n.id)).map(({ id, label }) => (
        <section key={id} id={id} className="border-b border-line py-20">
          <h2 className="text-3xl font-bold">{label}</h2>
          <p className="mt-2 text-muted">Coming in the next milestone.</p>
        </section>
      ))}
    </div>
  );
}
