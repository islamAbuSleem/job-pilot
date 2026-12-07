"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RotateCw, Search } from "lucide-react";

type Props = {
  defaultTitle?: string;
  defaultLocation?: string;
  message?: string | null;
};

const MAX_INPUT_LENGTH = 100;

export function SearchControls({
  defaultTitle = "Frontend Engineer",
  defaultLocation = "",
  message = null,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [jobTitle, setJobTitle] = useState(defaultTitle ?? "");
  const [location, setLocation] = useState(defaultLocation ?? "");
  const [isSearching, setIsSearching] = useState(false);
  const [lastSearch, setLastSearch] = useState<{
    title: string;
    location: string;
  } | null>(null);
  const [banner, setBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(message ? { type: "success", text: message } : null);

  function keepSearchInUrl(title: string, locationValue: string) {
    const next = new URLSearchParams(searchParams.toString());
    next.set("searchTitle", title);
    if (locationValue) next.set("searchLocation", locationValue);
    else next.delete("searchLocation");
    next.delete("page");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  async function runSearch(title: string, locationValue: string) {
    if (isSearching) return;
    setIsSearching(true);
    setBanner(null);
    keepSearchInUrl(title, locationValue);
    try {
      const res = await fetch("/api/agent/find", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ jobTitle: title, location: locationValue }),
      });
      const json = (await res.json()) as {
        success: boolean;
        data?: { jobsFound: number; strongMatches: number };
        error?: string;
      };
      if (!json.success) throw new Error(json.error || "Search failed");
      const found = json.data?.jobsFound ?? 0;
      const strong = json.data?.strongMatches ?? 0;
      if (found === 0) {
        setBanner({
          type: "success",
          text: "No jobs found for this query. Try a different title or location.",
        });
      } else if (strong === 0) {
        setBanner({
          type: "success",
          text: `Saved ${found} jobs. None scored 70+ yet — try refining your profile for stronger matches.`,
        });
      } else if (strong === found) {
        setBanner({ type: "success", text: `Saved ${found} jobs — all strong matches.` });
      } else {
        setBanner({
          type: "success",
          text: `Saved ${found} jobs, ${strong} of them strong matches.`,
        });
      }
      router.refresh();
    } catch (err) {
      setBanner({
        type: "error",
        text: err instanceof Error ? err.message : "Search failed. Please try again.",
      });
    } finally {
      setIsSearching(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isSearching) return;
    const title = jobTitle.trim();
    const locationValue = location.trim();
    if (!title) {
      setBanner({ type: "error", text: "Job title is required." });
      return;
    }
    if (title.length > MAX_INPUT_LENGTH) {
      setBanner({
        type: "error",
        text: `Job title must be ${MAX_INPUT_LENGTH} characters or fewer.`,
      });
      return;
    }
    if (locationValue.length > MAX_INPUT_LENGTH) {
      setBanner({
        type: "error",
        text: `Location must be ${MAX_INPUT_LENGTH} characters or fewer.`,
      });
      return;
    }
    setLastSearch({ title, location: locationValue });
    void runSearch(title, locationValue);
  }

  return (
    <div id="job-search" className="bg-surface border border-border rounded-2xl p-6">
      <form
        className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-4"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="job-title" className="text-[12px] font-medium leading-4 tracking-wide uppercase text-text-secondary">
            Job Title
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" aria-hidden />
            <input
              id="job-title"
              name="jobTitle"
              type="text"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="Frontend Engineer"
              maxLength={MAX_INPUT_LENGTH}
              className="w-full bg-surface border border-border rounded-md pl-10 pr-3 py-2 text-[14px] leading-5 text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="location" className="text-[12px] font-medium leading-4 tracking-wide uppercase text-text-secondary">
            Location
          </label>
          <input
            id="location"
            name="location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Remote, New York..."
            maxLength={MAX_INPUT_LENGTH}
            className="w-full bg-surface border border-border rounded-md px-3 py-2 text-[14px] leading-5 text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent"
          />
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            disabled={isSearching}
            className="inline-flex min-h-11 items-center gap-2 rounded-md bg-accent px-4 text-[14px] font-medium leading-5 text-accent-foreground hover:bg-accent-dark transition-colors w-full md:w-auto justify-center disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSearching ? (
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" aria-hidden>
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            ) : (
              <Search className="w-4 h-4" aria-hidden />
            )}
            {isSearching ? "Searching..." : "Find Jobs"}
          </button>
        </div>
      </form>

      {banner ? (
        <div
          role={banner.type === "error" ? "alert" : "status"}
          aria-live="polite"
          className={`mt-6 flex flex-wrap items-center gap-2 rounded-md border px-4 py-3 text-[14px] leading-5 ${
            banner.type === "success"
              ? "border-success-light bg-success-lightest text-success-foreground"
              : "border-error-light bg-error-light text-error"
          }`}
        >
          <span className="flex-1 min-w-0">{banner.text}</span>
          {banner.type === "error" && lastSearch ? (
            <button
              type="button"
              onClick={() => void runSearch(lastSearch.title, lastSearch.location)}
              disabled={isSearching}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-error px-3 text-[13px] font-medium text-error hover:bg-error-light transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <RotateCw className="w-3.5 h-3.5" aria-hidden />
              Retry
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
