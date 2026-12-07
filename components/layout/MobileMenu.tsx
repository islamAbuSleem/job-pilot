"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Lock, Menu, X } from "lucide-react";

type Props = {
  isAuthed: boolean;
  activePath?: string;
};

const LINKS = [
  { href: "/dashboard", label: "Dashboard", requiresAuth: true },
  { href: "/find-jobs", label: "Find Jobs", requiresAuth: false },
  { href: "/profile", label: "Profile", requiresAuth: true },
] as const;

function linkClass(active: boolean) {
  return `flex min-h-11 items-center rounded-md px-3 text-[14px] font-medium transition-colors ${
    active
      ? "bg-accent-muted text-accent"
      : "text-text-dark hover:bg-surface-secondary hover:text-accent"
  }`;
}

export function MobileMenu({ isAuthed, activePath }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const buttonRef = useRef<HTMLButtonElement>(null);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const close = () => setOpen(false);
  const ctaHref = isAuthed ? "/dashboard" : "/login";
  const ctaLabel = isAuthed ? "Open dashboard" : "Start for free";

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        className="inline-flex h-11 w-11 items-center justify-center rounded-md text-text-dark hover:bg-surface-secondary md:hidden"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      <div
        id="mobile-navigation"
        inert={!open}
        className={`absolute inset-x-0 top-16 z-20 overflow-hidden border-b border-border bg-surface transition-[max-height,opacity] duration-200 ease-out md:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 py-4">
          {LINKS.map((link) => {
            const active = activePath === link.href;
            const locked = link.requiresAuth && !isAuthed;

            return (
              <li key={link.href}>
                <Link
                  href={locked ? `/login?next=${link.href}` : link.href}
                  onClick={close}
                  aria-current={active ? "page" : undefined}
                  aria-label={locked ? `${link.label} (sign in required)` : undefined}
                  className={linkClass(active)}
                >
                  {link.label}
                  {locked ? (
                    <Lock className="ml-1.5 h-3.5 w-3.5" aria-hidden />
                  ) : null}
                </Link>
              </li>
            );
          })}
          <li className="pt-2">
            <Link
              href={ctaHref}
              onClick={close}
              className="flex min-h-11 w-full items-center justify-center rounded-md bg-accent-dark px-4 text-[14px] font-medium text-accent-foreground transition-opacity hover:opacity-90"
            >
              {ctaLabel}
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}
