"use client";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { DeviceFrame } from "@/components/ui/DeviceFrame";
import { LineWave } from "@/components/ui/LineWave";
import { profile } from "@/data/profile";
import { rise, stagger } from "@/lib/motion";

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div className="-z-10 absolute inset-0"><LineWave /></div>
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 sm:py-24 lg:min-h-[calc(100svh-10rem)] lg:grid-cols-12">
        <motion.div variants={stagger} initial="hidden" animate="show" className="lg:col-span-8">
          {profile.openToWork && (
            <motion.p variants={rise} className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-lime">
              <span className="size-2.5 rounded-full bg-lime" aria-hidden /> Open to opportunities
            </motion.p>
          )}
          <motion.h1 variants={rise} className="text-[clamp(2.6rem,7.2vw,5.25rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
            {profile.name}
            <span className="mt-4 block text-[0.5em] leading-tight text-lime">{profile.role}</span>
          </motion.h1>
          <motion.p variants={rise} className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{profile.summary}</motion.p>
          <motion.div variants={rise} className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button href="#work">View projects <ArrowDownRight size={18} aria-hidden className="transition-transform group-hover:translate-y-0.5" /></Button>
            <Button href="#contact" variant="outline">Contact <ArrowRight size={18} aria-hidden className="transition-transform group-hover:translate-x-1" /></Button>
          </motion.div>
          <motion.p variants={rise} className="mt-9 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted">
            <MapPin size={14} className="text-lime" aria-hidden /> {profile.location}
          </motion.p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 40, rotate: 0 }} animate={{ opacity: 1, y: 0, rotate: 4 }} whileHover={{ rotate: 0, y: -6 }} transition={{ duration: 0.7 }} className="mx-auto w-64 sm:w-72 lg:col-span-4">
          <DeviceFrame src={profile.heroImage} alt={`${profile.name} showcase`} />
        </motion.div>
      </div>
    </section>
  );
}
