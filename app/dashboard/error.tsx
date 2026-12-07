"use client";

import { RouteError } from "@/components/states/RouteError";

export default function DashboardError({
  error,
  reset,
}: Readonly<{
  error: Error & { digest?: string };
  reset: () => void;
}>) {
  return (
    <RouteError
      title="Dashboard failed to load"
      description="Something went wrong while loading your dashboard. Please try again."
      error={error}
      reset={reset}
    />
  );
}
