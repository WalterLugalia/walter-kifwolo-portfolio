import { Reveal } from "@/components/ui/Reveal";
import { Portrait } from "@/components/ui/Portrait";
import { Section } from "@/components/ui/Section";
import { milestones, mission, values, vision } from "@/data/about";
import { profile } from "@/data/profile";

const heading = "mt-24 mb-8 text-2xl font-extrabold tracking-tight sm:text-3xl";

export function About() {
  return (
    <Section id="about" label="01" title="About" accent="Me">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <Reveal className="mx-auto w-full max-w-80 lg:col-span-4">
          <Portrait src={profile.photo} alt={`Portrait of ${profile.name}`} />
        </Reveal>
        <Reveal className="lg:col-span-8">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-lime">Professional Summary</h3>
          <p className="mt-5 border-y border-line py-8 text-lg leading-relaxed sm:text-xl">{profile.professionalSummary}</p>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {[{ title: "Mission", text: mission }, { title: "Vision", text: vision }].map((item) => (
          <Reveal key={item.title} className="rounded-3xl border border-line bg-surface p-8">
            <h3 className="text-2xl font-extrabold text-lime">My {item.title}</h3>
            <p className="mt-4 text-lg leading-relaxed">{item.text}</p>
          </Reveal>
        ))}
      </div>

      <h3 className={heading}>What Drives Me</h3>
      <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v) => (
          <li key={v.title} className="bg-base p-7">
            <h4 className="text-lg font-bold">{v.title}</h4>
            <p className="mt-3 text-muted">{v.text}</p>
          </li>
        ))}
      </ul>

      <h3 className={heading}>My Milestones</h3>
      <ol className="border-b border-line">
        {milestones.map((m) => (
          <li key={m.title} className="border-t border-line py-5">
            <Reveal className="flex flex-col gap-2 sm:flex-row sm:gap-10">
              <span className="w-24 shrink-0 font-mono text-sm text-lime">{m.date}</span>
              <span className="font-semibold">{m.title}</span>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
