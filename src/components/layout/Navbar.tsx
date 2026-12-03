"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation, profile } from "@/data/profile";
import { useActiveSection } from "@/lib/useActiveSection";

const ids = navigation.map((n) => n.id);

export function Navbar() {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  const cv = profile.cvPath ? (
    <a href={profile.cvPath} download className="inline-flex items-center gap-2 rounded-full border border-lime/70 px-5 py-2.5 text-sm font-semibold hover:bg-lime/10">
      <Download size={16} aria-hidden /> Download CV
    </a>
  ) : (
    <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-line px-5 py-2.5 text-sm text-muted">
      <Download size={16} aria-hidden /> CV coming soon
    </span>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-base/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" aria-label={`${profile.name}, back to top`} className="text-2xl font-extrabold tracking-tighter">
          W<span className="text-lime">L</span>
        </a>
        <nav aria-label="Main" className="hidden lg:flex">
          {navigation.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} className="relative px-4 py-2 text-sm text-muted transition-colors hover:text-ink aria-[current]:text-ink">
              {label}
              {active === id && <motion.span layoutId="nav-mark" className="absolute inset-x-4 -bottom-0.5 h-0.5 bg-lime" />}
            </a>
          ))}
        </nav>
        <div className="hidden lg:block">{cv}</div>
        <button type="button" className="grid size-11 place-items-center lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" aria-label="Mobile" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-line lg:hidden">
            <div className="flex flex-col px-5 py-4 sm:px-8">
              {navigation.map(({ id, label }) => (
                <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="border-b border-line py-4 text-lg font-semibold">
                  {label}
                </a>
              ))}
              <div className="pt-5">{cv}</div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
