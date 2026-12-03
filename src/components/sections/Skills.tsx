import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <Section id="skills" label="04" title="" accent="Skills">
      <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((g) => (
          <div key={g.title} className="bg-base p-7">
            <Reveal>
              <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-lime">{g.title}</h3>
              <ul className="mt-5">
                {g.items.map((i) => <li key={i} className="border-t border-line py-3 font-semibold">{i}</li>)}
              </ul>
            </Reveal>
          </div>
        ))}
      </div>
    </Section>
  );
}
