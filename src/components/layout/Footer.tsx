import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
        <a href="#top" className="inline-flex items-center gap-2 hover:text-lime">Back to top <ArrowUp size={16} aria-hidden /></a>
      </div>
      {profile.flutterLogo && (
        <p className="mx-auto max-w-7xl px-5 pb-8 text-xs text-muted sm:px-8">
          Flutter and the related logo are trademarks of Google LLC. We are not endorsed by or affiliated with Google LLC.
        </p>
      )}
    </footer>
  );
}
