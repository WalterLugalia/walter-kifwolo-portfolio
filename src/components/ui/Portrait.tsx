import Image from "next/image";

export function Portrait({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="rounded-[2rem] border border-line bg-surface p-3 shadow-2xl shadow-black/60">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem] bg-white">
        <Image src={src} alt={alt} fill sizes="320px" className="object-cover" />
      </div>
    </div>
  );
}
