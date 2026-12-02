import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn("animate-pulse rounded-xl bg-surface-hover", className)}
      aria-hidden="true"
    />
  );
}

export function SectionSkeleton() {
  return (
    <div className="border-t border-border bg-background py-24 sm:py-32" aria-hidden="true">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Skeleton className="mb-4 h-4 w-24" />
        <Skeleton className="mb-4 h-10 w-2/3 max-w-md" />
        <Skeleton className="h-6 w-full max-w-lg" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          <Skeleton className="h-40" />
          <Skeleton className="h-40" />
        </div>
      </div>
    </div>
  );
}

export function ProjectsSkeleton() {
  return (
    <div className="border-t border-border bg-background py-24 sm:py-32" aria-hidden="true">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Skeleton className="mb-4 h-4 w-24" />
        <Skeleton className="mb-4 h-10 w-48" />
        <Skeleton className="mb-12 h-6 w-full max-w-xl" />
        <div className="grid gap-6 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="overflow-hidden rounded-2xl border border-border">
              <Skeleton className="aspect-[16/10] rounded-none" />
              <div className="space-y-3 p-6">
                <Skeleton className="h-6 w-2/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
