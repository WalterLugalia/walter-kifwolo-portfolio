import Image from "next/image";
import { BookOpen, GraduationCap, LayoutGrid, Layers, Shirt, UserRound, Video, Briefcase, FolderOpen } from "lucide-react";
import { profile } from "@/data/profile";

const featured = [
  { name: "Millpress", text: "Learning & Assessment", Icon: GraduationCap },
  { name: "LearnShelf", text: "Learning App", Icon: BookOpen },
];
const more = [
  { name: "Vybe", text: "Under active development", Icon: Video },
  { name: "Mtindo", text: "Fashion discovery & voting", Icon: Shirt },
];

// Original dashboard artwork drawn in code. Content comes from your projects.
export function AppScreen() {
  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#202a35] via-[#14171a] to-base px-4 pt-3">
      <div className="mx-auto h-5 w-20 rounded-full bg-black" aria-hidden />
      <div className="mt-4 flex items-start justify-between gap-2">
        <div>
          <p className="text-[0.65rem] text-muted">Project Dashboard:</p>
          <p className="text-[1.05rem] font-extrabold leading-tight">Flutter App Suite</p>
        </div>
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-lime text-[0.65rem] font-extrabold text-black" aria-hidden>WL</span>
      </div>
      <div className="grid flex-1 place-items-center" aria-hidden>
        <span className="grid size-20 rotate-12 place-items-center rounded-3xl border border-lime/40 bg-lime/10 shadow-[0_0_40px] shadow-lime/20">
          {profile.flutterLogo ? (
            <Image src={profile.flutterLogo} alt="" width={48} height={48} unoptimized className="size-12 -rotate-12 object-contain" />
          ) : (
            <Layers size={40} className="-rotate-12 text-lime" />
          )}
        </span>
      </div>
      <p className="text-sm font-bold">Flutter Projects</p>
      <ul className="mt-2 grid grid-cols-2 gap-2">
        {featured.map(({ name, text, Icon }) => (
          <li key={name} className="rounded-2xl border border-white/10 bg-white/5 p-2.5">
            <Icon size={16} className="text-lime" aria-hidden />
            <p className="mt-2 text-[0.7rem] font-bold">{name}</p>
            <p className="text-[0.6rem] leading-snug text-muted">{text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs font-bold">More projects</p>
      <ul className="mt-2 space-y-2">
        {more.map(({ name, text, Icon }) => (
          <li key={name} className="flex items-center gap-2.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-lime text-black"><Icon size={15} aria-hidden /></span>
            <div>
              <p className="text-[0.7rem] font-bold">{name}</p>
              <p className="text-[0.6rem] text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mb-3 mt-4 flex justify-around rounded-2xl border border-white/10 bg-black/40 py-2 text-muted" aria-label={`${profile.name} app navigation illustration`} role="img">
        <span className="rounded-lg bg-lime p-1 text-black"><LayoutGrid size={14} /></span>
        <FolderOpen size={14} className="self-center" />
        <Briefcase size={14} className="self-center" />
        <UserRound size={14} className="self-center" />
      </div>
    </div>
  );
}
