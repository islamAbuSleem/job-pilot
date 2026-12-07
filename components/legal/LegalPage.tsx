import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageviewTracker } from "@/components/PageviewTracker";

type Props = {
  isAuthed: boolean;
  path: string;
  title: string;
  lastUpdated: string;
  children: ReactNode;
};

export function LegalPage({
  isAuthed,
  path,
  title,
  lastUpdated,
  children,
}: Props) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <PageviewTracker path={path} />
      <Navbar isAuthed={isAuthed} />
      <main className="flex-1 w-full">
        <div className="mx-auto max-w-3xl px-6 md:px-8 py-12">
          <article className="bg-surface border border-border rounded-2xl p-8 md:p-12 shadow-[0px_1px_3px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-accent">
              Legal
            </p>
            <h1 className="mt-2 text-[32px] font-bold leading-tight tracking-tight text-text-primary">
              {title}
            </h1>
            <p className="mt-3 text-[12px] leading-4 text-text-muted">
              Last updated: {lastUpdated}
            </p>
            <div className="mt-8 flex flex-col gap-8 text-[14px] leading-6 text-text-secondary">
              {children}
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
}
