import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Page not found — JobPilot",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="w-full bg-surface border-b border-border">
        <div className="mx-auto max-w-[1440px] h-16 px-6 flex items-center">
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
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-accent">
            404
          </p>
          <h1 className="mt-3 text-[32px] font-bold leading-tight tracking-tight text-text-primary">
            Page not found
          </h1>
          <p className="mt-3 text-[14px] leading-6 text-text-secondary">
            The page you are looking for does not exist or may have moved.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-md px-4 py-2 bg-accent text-accent-foreground text-[14px] font-medium hover:bg-accent-dark transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
