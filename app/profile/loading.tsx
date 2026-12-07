import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Skeleton } from "@/components/states/Skeleton";

export default function ProfileLoading() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar isAuthed />
      <main className="flex-1 w-full">
        <div className="mx-auto max-w-[1440px] px-8 py-12">
          <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-6">
            <div className="bg-surface border border-border rounded-2xl p-6">
              <Skeleton className="h-5 w-64" />
              <Skeleton className="mt-3 h-4 w-full max-w-lg" />
            </div>

            <div className="bg-surface border border-border rounded-2xl p-6">
              <Skeleton className="h-5 w-20" />
              <Skeleton className="mt-3 h-4 w-full max-w-md" />
              <Skeleton className="mt-6 h-40 w-full" />
            </div>

            <div className="bg-surface border border-border rounded-2xl p-6">
              <Skeleton className="h-5 w-40" />
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                {Array.from({ length: 6 }, (_, i) => (
                  <div key={i} className="flex flex-col gap-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-9 w-full" />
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
