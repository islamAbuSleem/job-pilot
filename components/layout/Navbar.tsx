import Link from "next/link";
import { Lock, Sparkles } from "lucide-react";
import { MobileMenu } from "@/components/layout/MobileMenu";

type Props = {
  isAuthed: boolean;
  activePath?: string;
};

function linkClass(active: boolean) {
  return `text-[14px] font-medium leading-5 transition-colors ${
    active
      ? "text-accent border-b-2 border-accent pb-1"
      : "text-text-dark hover:text-accent"
  }`;
}

export function Navbar({ isAuthed, activePath }: Props) {
  return (
    <header className="relative w-full bg-surface border-b border-border">
      <nav className="mx-auto max-w-[1440px] h-16 px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span
            className="w-9 h-9 rounded-[10px] flex items-center justify-center"
            style={{
              background: "linear-gradient(45deg, #7C5CFC 0%, #4A2EC5 100%)",
            }}
          >
            <Sparkles className="w-5 h-5 text-accent-foreground" />
          </span>
          <span className="text-[19px] font-bold leading-7 text-text-darkest">
            JobPilot
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          <li>
            <Link
              href={isAuthed ? "/dashboard" : "/login?next=/dashboard"}
              aria-label={isAuthed ? undefined : "Dashboard (sign in required)"}
              className={`${linkClass(activePath === "/dashboard")} inline-flex items-center gap-1`}
            >
              Dashboard
              {isAuthed ? null : <Lock className="w-3.5 h-3.5" aria-hidden />}
            </Link>
          </li>
          <li>
            <Link href="/find-jobs" className={linkClass(activePath === "/find-jobs")}>
              Find Jobs
            </Link>
          </li>
          <li>
            <Link
              href={isAuthed ? "/profile" : "/login?next=/profile"}
              aria-label={isAuthed ? undefined : "Profile (sign in required)"}
              className={`${linkClass(activePath === "/profile")} inline-flex items-center gap-1`}
            >
              Profile
              {isAuthed ? null : <Lock className="w-3.5 h-3.5" aria-hidden />}
            </Link>
          </li>
        </ul>

        <Link
          href={isAuthed ? "/dashboard" : "/login"}
          className="hidden md:inline-flex items-center justify-center rounded-md px-4 py-2 bg-accent-dark text-accent-foreground text-[14px] font-medium hover:opacity-90 transition-opacity"
        >
          {isAuthed ? "Open dashboard" : "Start for free"}
        </Link>

        <MobileMenu isAuthed={isAuthed} activePath={activePath} />
      </nav>
    </header>
  );
}
