import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Skeleton } from "@/components/states/Skeleton";

export default function DashboardLoading() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar isAuthed activePath="/dashboard" />
      <main className="flex-1 w-full">
        <div className="mx-auto max-w-[1440px] px-8 py-12">
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }, (_, i) => (
                <div key={i} className="bg-surface border border-border rounded-2xl p-6">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="mt-3 h-8 w-20" />
                  <Skeleton className="mt-3 h-4 w-24" />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {Array.from({ length: 2 }, (_, i) => (
                <div key={i} className="bg-surface border border-border rounded-2xl p-6">
                  <Skeleton className="h-5 w-36" />
                  <div className="mt-6 flex flex-col gap-5">
                    {Array.from({ length: 4 }, (_, j) => (
                      <div key={j} className="flex items-start gap-3">
                        <Skeleton className="h-4 w-4 rounded-full" />
                        <div className="flex-1">
                          <Skeleton className="h-4 w-3/4" />
                          <Skeleton className="mt-2 h-3 w-24" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              <div className="lg:col-span-3 bg-surface border border-border rounded-2xl p-6">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="mt-6 h-56 w-full" />
              </div>
              <div className="lg:col-span-2 bg-surface border border-border rounded-2xl p-6">
                <Skeleton className="h-5 w-36" />
                <Skeleton className="mt-6 h-56 w-full" />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
