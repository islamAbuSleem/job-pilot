import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Skeleton } from "@/components/states/Skeleton";

export default function FindJobsLoading() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar isAuthed={false} activePath="/find-jobs" />
      <main className="flex-1 w-full">
        <div className="mx-auto max-w-[1440px] px-8 py-12">
          <div className="flex flex-col gap-6">
            <div className="bg-surface border border-border rounded-2xl p-6">
              <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-4">
                <div className="flex flex-col gap-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-9 w-full" />
                </div>
                <div className="flex flex-col gap-2">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-9 w-full" />
                </div>
                <div className="flex items-end">
                  <Skeleton className="h-9 w-full md:w-28" />
                </div>
              </div>
            </div>

            <div className="bg-surface border border-border rounded-2xl overflow-hidden">
              <div className="hidden md:grid grid-cols-[minmax(0,1.4fr)_minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.8fr)] gap-4 px-6 py-3 border-b border-border">
                {Array.from({ length: 5 }, (_, i) => (
                  <Skeleton key={i} className="h-4 w-16" />
                ))}
              </div>
              <div className="divide-y divide-border">
                {Array.from({ length: 6 }, (_, i) => (
                  <div key={i} className="flex flex-col gap-3 p-4 md:grid md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.8fr)] md:items-center md:gap-4 md:px-6 md:py-4">
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-8 w-8 rounded-full" />
                      <Skeleton className="h-4 w-32" />
                    </div>
                    <Skeleton className="h-4 w-40" />
                    <Skeleton className="h-2 w-24" />
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-16" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
