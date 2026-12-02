import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { TechStrip } from "@/components/sections/TechStrip";
import { Work } from "@/components/sections/Work";
import { Upcoming } from "@/components/sections/Upcoming";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-lime focus:px-4 focus:py-2 focus:text-base">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <TechStrip />
        <Upcoming ids={["about"]} />
        <Work />
        <Upcoming ids={["skills", "experience", "contact"]} />
      </main>
    </>
  );
}
