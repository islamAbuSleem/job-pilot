"use client";

import { useSyncExternalStore, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Bookmark, BookmarkCheck, ChevronDown, ExternalLink, Search } from "lucide-react";
import type { Job } from "./types";
import { MatchScoreBar } from "./MatchScoreBar";
import { CompanyMark } from "./CompanyMark";
import { JobsPagination } from "./JobsPagination";
import {
  MATCH_FILTERS,
  SORT_OPTIONS,
  type MatchFilter,
  type SortKey,
} from "@/lib/jobs-query";

const SAVED_KEY = "jobpilot:saved-jobs";
const SAVED_EVENT = "jobpilot:saved-jobs-changed";

function subscribeSaved(callback: () => void) {
  window.addEventListener(SAVED_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(SAVED_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSavedSnapshot(): string {
  try {
    return window.localStorage.getItem(SAVED_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getSavedServerSnapshot(): string {
  return "[]";
}

function parseSaved(raw: string): string[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

type Props = {
  jobs: Job[];
  total: number;
  page: number;
  pageSize: number;
  pageCount: number;
  start: number;
  end: number;
  filter: MatchFilter;
  sort: SortKey;
  query: string;
};

export function JobsList({
  jobs,
  total,
  page,
  pageSize,
  pageCount,
  start,
  end,
  filter,
  sort,
  query,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [searchInput, setSearchInput] = useState(query);
  const savedRaw = useSyncExternalStore(
    subscribeSaved,
    getSavedSnapshot,
    getSavedServerSnapshot,
  );
  const savedIds = parseSaved(savedRaw);

  function toggleSaved(id: string) {
    const current = parseSaved(getSavedSnapshot());
    const next = current.includes(id)
      ? current.filter((value) => value !== id)
      : [...current, id];
    try {
      window.localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(SAVED_EVENT));
    } catch {
      /* storage may be unavailable */
    }
  }

  function pushParams(updates: Record<string, string | null>) {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (value === null || value === "") next.delete(key);
      else next.set(key, value);
    }
    if (!("page" in updates)) next.delete("page");
    const qs = next.toString();
    startTransition(() => {
      router.push(qs ? `${pathname}?${qs}` : pathname);
    });
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    pushParams({ q: searchInput.trim() || null });
  }

  return (
    <>
      <div className="bg-surface border border-border rounded-2xl p-4">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <form onSubmit={handleSearchSubmit} className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" aria-hidden />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Filter by company or role..."
              aria-label="Filter jobs by company or role"
              className="w-full bg-surface border border-border rounded-md pl-10 pr-3 py-2 text-[14px] leading-5 text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent"
            />
          </form>
          <div className="flex items-center gap-2">
            <DropdownMenu
              value={filter}
              onChange={(v) => pushParams({ filter: v === "all" ? null : v })}
              options={MATCH_FILTERS}
            />
            <DropdownMenu
              value={sort}
              onChange={(v) => pushParams({ sort: v === "matchScore" ? null : v })}
              options={SORT_OPTIONS}
            />
          </div>
        </div>
      </div>

      <div className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="hidden md:grid grid-cols-[minmax(0,1.4fr)_minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.8fr)_auto] gap-4 px-6 py-3 border-b border-border bg-surface">
          <span className="text-[12px] font-medium leading-4 tracking-wide uppercase text-text-secondary">Company</span>
          <span className="text-[12px] font-medium leading-4 tracking-wide uppercase text-text-secondary">Role</span>
          <span className="text-[12px] font-medium leading-4 tracking-wide uppercase text-text-secondary">Match Score</span>
          <span className="text-[12px] font-medium leading-4 tracking-wide uppercase text-text-secondary">Salary Est.</span>
          <span className="text-[12px] font-medium leading-4 tracking-wide uppercase text-text-secondary">Date Found</span>
          <span className="sr-only">Actions</span>
        </div>

        {jobs.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-[14px] leading-5 text-text-secondary">
              {total === 0
                ? "No jobs yet. Run a search above to find your first matches."
                : "No jobs match your filters."}
            </p>
            {total === 0 ? (
              <a
                href="#job-search"
                className="mt-4 inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-4 text-[14px] font-medium text-accent-foreground hover:bg-accent-dark transition-colors"
              >
                Search for jobs
              </a>
            ) : (
              <button
                type="button"
                onClick={() => pushParams({ q: null, filter: null, sort: null, page: null })}
                className="mt-4 inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-surface px-4 text-[14px] font-medium text-text-primary hover:bg-surface-secondary transition-colors"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <ul className={isPending ? "opacity-60 transition-opacity" : "transition-opacity"}>
            {jobs.map((job) => {
              const saved = savedIds.includes(job.id);

              return (
                <li
                  key={job.id}
                  className="border-b border-border last:border-b-0 hover:bg-surface-secondary transition-colors"
                >
                  <div className="flex flex-col gap-3 p-4 md:grid md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.8fr)_auto] md:items-center md:gap-4 md:px-6 md:py-4">
                    <Link
                      href={`/find-jobs/${job.id}`}
                      className="flex min-w-0 flex-col gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:col-span-5 md:grid md:grid-cols-subgrid md:items-center"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <CompanyMark name={job.company} />
                        <span className="text-[14px] font-medium leading-5 text-text-primary truncate">
                          {job.company}
                        </span>
                      </div>
                      <span className="text-[14px] font-medium leading-5 text-text-primary md:truncate">
                        {job.role}
                      </span>
                      <MatchScoreBar score={job.matchScore} />
                      <span className="text-[14px] leading-5 text-text-primary">
                        <span className="text-text-secondary md:hidden">Salary: </span>
                        {job.salary || "Not listed"}
                      </span>
                      <span className="text-[14px] leading-5 text-text-secondary">
                        <span className="md:hidden">Found: </span>
                        {job.dateFound}
                      </span>
                    </Link>

                    <div className="flex items-center gap-2 md:justify-end">
                      <button
                        type="button"
                        onClick={() => toggleSaved(job.id)}
                        aria-pressed={saved}
                        aria-label={saved ? `Unsave ${job.role}` : `Save ${job.role}`}
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-md border transition-colors ${
                          saved
                            ? "border-accent bg-accent-muted text-accent"
                            : "border-border bg-surface text-text-secondary hover:text-accent hover:bg-accent-muted"
                        }`}
                      >
                        {saved ? (
                          <BookmarkCheck className="h-4 w-4" aria-hidden />
                        ) : (
                          <Bookmark className="h-4 w-4" aria-hidden />
                        )}
                      </button>
                      {job.applyUrl ? (
                        <a
                          href={job.applyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md bg-accent px-3 text-[13px] font-medium text-accent-foreground hover:bg-accent-dark transition-colors"
                        >
                          Apply
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                        </a>
                      ) : (
                        <Link
                          href={`/find-jobs/${job.id}`}
                          className="inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-surface px-3 text-[13px] font-medium text-text-primary hover:bg-surface-secondary transition-colors"
                        >
                          View
                        </Link>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {total > 0 && (
          <div className="px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3 border-t border-border">
            <p className="text-[14px] leading-5 text-text-secondary" aria-live="polite">
              Showing <span className="text-text-primary font-medium">{start}</span> to{" "}
              <span className="text-text-primary font-medium">{end}</span> of{" "}
              <span className="text-text-primary font-medium">{total}</span> results
              {pageSize > 0 ? ` (${pageSize} per page)` : null}
            </p>
            <JobsPagination
              page={page}
              pageCount={pageCount}
              onChange={(p) => pushParams({ page: p === 1 ? null : String(p) })}
            />
          </div>
        )}
      </div>
    </>
  );
}

type DropdownOption<T extends string> = { value: T; label: string };

function DropdownMenu<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (next: T) => void;
  options: ReadonlyArray<DropdownOption<T>>;
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="min-h-11 appearance-none bg-surface border border-border rounded-md pl-3 pr-9 text-[14px] leading-5 text-text-primary focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" aria-hidden />
    </div>
  );
}
