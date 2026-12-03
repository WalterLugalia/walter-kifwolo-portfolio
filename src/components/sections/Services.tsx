import { ArrowRight, GraduationCap, ShoppingBag, Smartphone, Wallet } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { profile } from "@/data/profile";
import { process, services, startingPrice } from "@/data/services";

const icons = [Wallet, ShoppingBag, GraduationCap, Smartphone];
const quote = (subject: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(subject)}`;

export function Services() {
  return (
    <Section id="services" label="02" title="My" accent="Services">
      <p className="mb-10 text-xl">
        Projects from as low as <strong className="text-lime">{startingPrice}</strong> per project.
      </p>
      <ul className="grid gap-6 md:grid-cols-2">
        {services.map((s, i) => {
          const Icon = icons[i];
          return (
            <li key={s.title} className="rounded-3xl border border-line bg-surface transition-colors hover:border-lime/60">
              <Reveal className="flex h-full flex-col p-8">
                <Icon className="text-lime" size={30} aria-hidden />
                <h3 className="mt-5 text-2xl font-bold">{s.title}</h3>
                <p className="mt-3 text-muted">{s.text}</p>
                <ul className="mt-6 mb-8 space-y-2">
                  {s.includes.map((item) => (
                    <li key={item} className="flex gap-3 text-sm"><span className="text-lime" aria-hidden>✳</span>{item}</li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <Button href={quote(`Quote request: ${s.title}`)} external variant="outline">Request a quote <ArrowRight size={16} aria-hidden /></Button>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
      <h3 className="mt-20 mb-8 text-2xl font-extrabold sm:text-3xl">How We Work</h3>
      <ol className="grid gap-8 md:grid-cols-3">
        {process.map((step, i) => (
          <li key={step.title} className="border-t border-lime/50 pt-5">
            <span className="font-mono text-xs text-lime">0{i + 1}</span>
            <h4 className="mt-2 text-xl font-bold">{step.title}</h4>
            <p className="mt-2 text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
