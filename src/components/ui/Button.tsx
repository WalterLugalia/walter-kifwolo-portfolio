import type { ReactNode } from "react";

type Props = { href: string; children: ReactNode; variant?: "solid" | "outline"; download?: boolean; external?: boolean };

export function Button({ href, children, variant = "solid", download, external }: Props) {
  const style =
    variant === "solid"
      ? "bg-lime text-base hover:bg-ink"
      : "border border-lime/70 text-ink hover:bg-lime/10";
  return (
    <a href={href} download={download} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className={`group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 text-sm font-bold transition-colors ${style}`}>
      {children}
    </a>
  );
}
