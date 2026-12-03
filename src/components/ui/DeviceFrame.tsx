import Image from "next/image";
import { AppScreen } from "./AppScreen";

export function DeviceFrame({ src, alt }: { src: string | null; alt: string }) {
  return (
    <div className="relative aspect-[9/19] w-full rounded-[2.75rem] border border-line bg-surface p-2.5 shadow-2xl shadow-black/60">
      <div className="relative h-full overflow-hidden rounded-[2.25rem] bg-base">
        {src ? (
          <Image src={src} alt={alt} fill priority sizes="300px" className="object-cover" />
        ) : (
          <AppScreen />
        )}
      </div>
    </div>
  );
}
