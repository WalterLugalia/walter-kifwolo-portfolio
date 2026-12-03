"use client";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { profile } from "@/data/profile";

const links = [
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
];

const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;

export function Contact() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <Section id="contact" label="06" title="" accent="Contact">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="max-w-lg text-lg text-muted">{profile.interest}</p>
          <p className="mt-6 break-all text-2xl font-bold sm:text-3xl">{profile.email}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button href={gmail} external><Mail size={18} aria-hidden /> Email me</Button>
            <button type="button" onClick={copy} className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-lime/70 px-6 text-sm font-bold hover:bg-lime/10">
              {status === "copied" ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
              {status === "copied" ? "Copied" : "Copy address"}
            </button>
          </div>
          <a href={`mailto:${profile.email}`} className="mt-4 inline-block text-sm text-muted underline underline-offset-4 hover:text-lime">
            Or open in your mail app
          </a>
          <p role="status" className="mt-3 text-sm text-muted">{status === "failed" ? "Couldn't copy. Please select the address above." : ""}</p>
        </div>
        <ul className="lg:col-span-5">
          {links.map((l) => (
            <li key={l.label} className="border-t border-line last:border-b">
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between py-7 text-2xl font-bold hover:text-lime">
                {l.label} <ArrowUpRight aria-hidden className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
