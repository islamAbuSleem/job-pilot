"use client";

import { RouteError } from "@/components/states/RouteError";

export default function FindJobsError({
  error,
  reset,
}: Readonly<{
  error: Error & { digest?: string };
  reset: () => void;
}>) {
  return (
    <RouteError
      title="Find Jobs failed to load"
      description="Something went wrong while loading your jobs. Please try again."
      error={error}
      reset={reset}
    />
  );
}
